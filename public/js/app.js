(() => {
  'use strict';

  const form = document.getElementById('student-form');
  const tableBody = document.getElementById('student-table-body');
  const searchInput = document.getElementById('student-search');
  const departmentFilter = document.getElementById('department-filter');
  const yearFilter = document.getElementById('year-filter');
  const departmentInput = document.getElementById('department');
  const detailsDialog = document.getElementById('student-details');
  const clearFiltersButton = document.getElementById('clear-filters');

  if (!form || !tableBody || !searchInput || !departmentFilter || !yearFilter) {
    return;
  }

  // Use the form's accessible inline validation below instead of browser-only tooltips.
  form.noValidate = true;

  let students = [];

  let editingStudentId = null;
  let isSaving = false;
  let isLoading = false;
  let loadError = '';

  const resultCount = document.querySelector('[data-result-count]');
  const formHeading = document.getElementById('form-heading');
  const messageRegion = document.createElement('p');
  messageRegion.className = 'form-message';
  messageRegion.setAttribute('role', 'status');
  messageRegion.setAttribute('aria-live', 'polite');
  messageRegion.setAttribute('aria-atomic', 'true');
  form.insertAdjacentElement('beforebegin', messageRegion);

  async function apiRequest(url, options = {}) {
    let response;
    try {
      response = await fetch(url, {
        ...options,
        headers: { 'Content-Type': 'application/json', ...options.headers }
      });
    } catch (error) {
      throw new Error('Could not reach the server. Check your connection and try again.');
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error('The server returned an unreadable response.');
    }
    if (!response.ok || result.success === false) {
      throw new Error(result.error || 'The request could not be completed.');
    }
    return result;
  }

  function normalizeStudent(student) {
    return {
      ...student,
      id: String(student.id),
      registerNumber: student.registerNumber || '',
      fullName: student.fullName || '',
      email: student.email || '',
      phone: student.phone || '',
      gender: student.gender || '',
      department: student.department || '',
      year: String(student.year || ''),
      address: student.address || ''
    };
  }

  async function loadStudents() {
    isLoading = true;
    loadError = '';
    renderStudents();
    try {
      const result = await apiRequest('/api/students');
      students = (result.data || []).map(normalizeStudent);
      loadError = '';
      populateDepartmentOptions();
      renderStudents();
      return true;
    } catch (error) {
      loadError = error.message;
      populateDepartmentOptions();
      renderStudents();
      showMessage(error.message, 'error');
      return false;
    } finally {
      isLoading = false;
      renderStudents();
    }
  }

  function formatYear(year) {
    if (year === '1') return 'First year';
    if (year === '2') return 'Second year';
    return year || '—';
  }

  function formatLabel(value) {
    if (!value) return '—';
    return value.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  function makeCell(value) {
    const cell = document.createElement('td');
    cell.textContent = value || '—';
    return cell;
  }

  function makeActionButton(action, label, student) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = action === 'delete' ? 'button-delete' : 'button-edit';
    button.dataset.action = action;
    button.dataset.studentId = student.id;
    button.textContent = label;
    button.setAttribute('aria-label', `${label} ${student.fullName}`);
    return button;
  }

  function getVisibleStudents() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const department = departmentFilter.value;
    const year = yearFilter.value;

    return students.filter((student) => {
      const matchesSearch = !query ||
        student.fullName.toLocaleLowerCase().includes(query) ||
        student.registerNumber.toLocaleLowerCase().includes(query) ||
        student.email.toLocaleLowerCase().includes(query);
      const matchesDepartment = !department || student.department === department;
      const matchesYear = !year || student.year === year;
      return matchesSearch && matchesDepartment && matchesYear;
    });
  }

  function renderStudents() {
    const visibleStudents = getVisibleStudents();
    tableBody.replaceChildren();
    tableBody.setAttribute('aria-busy', String(isLoading));

    if (visibleStudents.length === 0) {
      const row = document.createElement('tr');
      row.className = 'empty-row';
      row.dataset.state = isLoading ? 'loading' : loadError ? 'error' : 'empty';
      const cell = document.createElement('td');
      cell.colSpan = 6;
      const icon = document.createElement('span');
      icon.className = 'empty-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = isLoading ? '' : loadError ? '!' : '•';
      const title = document.createElement('strong');
      title.textContent = isLoading ? 'Loading students…' : loadError ? 'Students could not be loaded' : students.length ? 'No matching students' : 'No student records yet';
      const description = document.createElement('span');
      description.textContent = isLoading ? 'Please wait while records are loaded.' : loadError ? 'Check the connection and retry.' : students.length
        ? 'Try changing the search or filters.'
        : 'Add a student to begin building the directory.';
      cell.append(icon, title, description);
      if (loadError && !isLoading) {
        const retryButton = document.createElement('button');
        retryButton.className = 'button button-secondary';
        retryButton.type = 'button';
        retryButton.dataset.retryStudents = '';
        retryButton.textContent = 'Retry loading students';
        cell.append(retryButton);
      } else if (!isLoading && !loadError && students.length === 0) {
        const addLink = document.createElement('a');
        addLink.className = 'button button-primary';
        addLink.href = '#add-student';
        addLink.textContent = 'Add the first student';
        cell.append(addLink);
      }
      row.append(cell);
      tableBody.append(row);
    } else {
      visibleStudents.forEach((student) => {
        const row = document.createElement('tr');
        row.append(
          makeCell(student.registerNumber),
          makeCell(student.fullName),
          makeCell(student.email),
          makeCell(student.department),
          makeCell(formatYear(student.year))
        );

        const actions = document.createElement('td');
        actions.append(
          makeActionButton('details', 'View', student),
          document.createTextNode(' '),
          makeActionButton('edit', 'Edit', student),
          document.createTextNode(' '),
          makeActionButton('delete', 'Delete', student)
        );
        row.append(actions);
        tableBody.append(row);
      });
    }

    if (resultCount) {
      const count = visibleStudents.length;
      resultCount.textContent = `Showing ${count} ${count === 1 ? 'student' : 'students'}`;
    }

    updateStatistics();
  }

  function updateStatistics() {
    const departments = new Set(students.map((student) => student.department).filter(Boolean));
    const values = {
      total: students.length,
      departments: departments.size,
      'first-year': students.filter((student) => student.year === '1').length,
      'second-year': students.filter((student) => student.year === '2').length
    };

    Object.entries(values).forEach(([key, value]) => {
      const target = document.querySelector(`[data-stat="${key}"]`);
      if (target) target.textContent = String(value);
    });
  }

  function populateDepartmentOptions() {
    const departments = [...new Set(students.map((student) => student.department).filter(Boolean))]
      .sort((first, second) => first.localeCompare(second));

    updateSelectOptions(departmentFilter, 'All departments', departments);
    if (departmentInput) updateSelectOptions(departmentInput, 'Select department', departments);
  }

  function updateSelectOptions(select, placeholder, options) {
    const selectedValue = select.value;
    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = placeholder;
    select.replaceChildren(placeholderOption);

    options.forEach((value) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      select.append(option);
    });

    select.value = options.includes(selectedValue) ? selectedValue : '';
  }

  function showMessage(message, type = 'success') {
    messageRegion.textContent = message;
    messageRegion.dataset.messageType = type;
    messageRegion.setAttribute('role', type === 'error' ? 'alert' : 'status');
  }

  function clearMessage() {
    messageRegion.textContent = '';
    delete messageRegion.dataset.messageType;
    messageRegion.setAttribute('role', 'status');
  }

  function clearFieldErrors() {
    form.querySelectorAll('.field-error').forEach((error) => error.remove());
    form.querySelectorAll('[aria-invalid="true"]').forEach((field) => {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    });
  }

  function showFieldError(fieldName, message) {
    const field = form.elements[fieldName];
    const container = field && field.closest('.form-field');
    if (!field || !container) return;

    const error = document.createElement('span');
    error.className = 'field-error';
    error.id = `${fieldName}-error`;
    error.textContent = message;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', error.id);
    container.append(error);
  }

  function resetFormMode() {
    editingStudentId = null;
    if (formHeading) formHeading.textContent = 'Add a student';
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.innerHTML = 'Save student <span aria-hidden="true">→</span>';
  }

  function populateForm(student) {
    form.elements.registerNumber.value = student.registerNumber;
    form.elements.fullName.value = student.fullName;
    form.elements.email.value = student.email;
    form.elements.phone.value = student.phone || '';
    form.elements.gender.value = student.gender || '';
    form.elements.department.value = student.department;
    form.elements.year.value = student.year;
    form.elements.address.value = student.address || '';
  }

  function validateStudentData(data) {
    const required = [
      ['registerNumber', 'Enter a register number.'],
      ['fullName', 'Enter the student’s full name.'],
      ['email', 'Enter an email address.'],
      ['department', 'Choose a department.'],
      ['year', 'Choose a year.']
    ];
    for (const [field, message] of required) {
      if (!data[field]) return { field, message };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return { field: 'email', message: 'Enter a valid email address.' };
    }
    return null;
  }

  function getFormData() {
    return {
      registerNumber: form.elements.registerNumber.value.trim(),
      fullName: form.elements.fullName.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      gender: form.elements.gender.value,
      department: form.elements.department.value,
      year: form.elements.year.value,
      address: form.elements.address.value.trim()
    };
  }

  function displayStudentDetails(student) {
    if (!detailsDialog) return;

    const details = {
      registerNumber: student.registerNumber,
      fullName: student.fullName,
      email: student.email,
      phone: student.phone || '—',
      gender: formatLabel(student.gender),
      department: student.department,
      year: formatYear(student.year),
      address: student.address || '—'
    };

    Object.entries(details).forEach(([key, value]) => {
      const target = detailsDialog.querySelector(`[data-detail="${key}"]`);
      if (target) target.textContent = value;
    });

    if (typeof detailsDialog.showModal === 'function') {
      if (!detailsDialog.open) detailsDialog.showModal();
    } else {
      detailsDialog.setAttribute('open', '');
    }
  }

  function startEditing(student) {
    editingStudentId = student.id;
    populateForm(student);
    clearMessage();
    if (formHeading) formHeading.textContent = `Edit ${student.fullName}`;
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.innerHTML = 'Update student <span aria-hidden="true">→</span>';
    document.getElementById('add-student').scrollIntoView({ behavior: 'smooth', block: 'start' });
    form.elements.fullName.focus({ preventScroll: true });
  }

  async function deleteStudent(student, button) {
    const confirmed = window.confirm(`Permanently delete ${student.fullName} (${student.registerNumber})? This action cannot be undone.`);
    if (!confirmed) return;
    if (button) {
      button.disabled = true;
      button.textContent = 'Deleting…';
    }
    try {
      await apiRequest(`/api/students/${encodeURIComponent(student.id)}`, { method: 'DELETE' });
      if (await loadStudents()) showMessage(`${student.fullName} was deleted.`);
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = 'Delete';
      }
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSaving) return;
    clearFieldErrors();
    clearMessage();

    const data = getFormData();
    const validationError = validateStudentData(data);
    if (validationError) {
      showFieldError(validationError.field, validationError.message);
      showMessage(validationError.message, 'error');
      form.elements[validationError.field].focus();
      return;
    }

    isSaving = true;
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.textContent : '';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = editingStudentId ? 'Updating…' : 'Saving…';
    }

    try {
      const wasEditing = Boolean(editingStudentId);
      await apiRequest(wasEditing
        ? '/api/students/' + encodeURIComponent(editingStudentId)
        : '/api/students', {
        method: wasEditing ? 'PUT' : 'POST',
        body: JSON.stringify(data)
      });
      form.reset();
      resetFormMode();
      if (await loadStudents()) {
        showMessage(wasEditing ? data.fullName + '’s record was updated.' : data.fullName + ' was added.');
      }
    } catch (error) {
      if (error.message.toLowerCase().includes('register number')) {
        showFieldError('registerNumber', error.message);
        form.elements.registerNumber.focus();
      }
      showMessage(error.message, 'error');
    } finally {
      isSaving = false;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    }
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      resetFormMode();
      clearFieldErrors();
      clearMessage();
    }, 0);
  });

  form.addEventListener('input', (event) => {
    if (event.target.matches('[aria-invalid="true"]')) {
      event.target.removeAttribute('aria-invalid');
      event.target.removeAttribute('aria-describedby');
      const error = event.target.closest('.form-field')?.querySelector('.field-error');
      if (error) error.remove();
      clearMessage();
    }
  });

  form.addEventListener('change', (event) => {
    if (event.target.matches('[aria-invalid="true"]')) {
      event.target.removeAttribute('aria-invalid');
      event.target.removeAttribute('aria-describedby');
      const error = event.target.closest('.form-field')?.querySelector('.field-error');
      if (error) error.remove();
      clearMessage();
    }
  });

  const openFormButton = document.querySelector('[data-open-form]');
  if (openFormButton) {
    openFormButton.addEventListener('click', () => {
      form.reset();
      resetFormMode();
      clearMessage();
      document.getElementById('add-student').scrollIntoView({ behavior: 'smooth', block: 'start' });
      form.elements.registerNumber.focus({ preventScroll: true });
    });
  }

  const filtersForm = document.querySelector('.filters');
  if (filtersForm) filtersForm.addEventListener('submit', (event) => event.preventDefault());

  tableBody.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action]');
    if (event.target.closest('button[data-retry-students]')) {
      loadStudents();
      return;
    }
    if (!button) return;

    const student = students.find((item) => item.id === button.dataset.studentId);
    if (!student) return;

    switch (button.dataset.action) {
      case 'details':
        try {
          if (detailsDialog && !detailsDialog.open) {
            displayStudentDetails({
              registerNumber: 'Loading…', fullName: 'Loading…', email: 'Loading…', phone: '',
              gender: '', department: 'Loading…', year: '', address: ''
            });
          }
          const result = await apiRequest('/api/students/' + encodeURIComponent(student.id));
          displayStudentDetails(normalizeStudent(result.data));
        } catch (error) {
          if (detailsDialog?.open) detailsDialog.close();
          showMessage(error.message, 'error');
        }
        break;
      case 'edit':
        startEditing(student);
        break;
      case 'delete':
        deleteStudent(student, button);
        break;
      default:
        break;
    }
  });

  searchInput.addEventListener('input', renderStudents);
  departmentFilter.addEventListener('change', renderStudents);
  yearFilter.addEventListener('change', renderStudents);

  if (clearFiltersButton) {
    clearFiltersButton.addEventListener('click', () => {
      searchInput.value = '';
      departmentFilter.value = '';
      yearFilter.value = '';
      renderStudents();
      searchInput.focus();
    });
  }

  const navigationLinks = document.querySelectorAll('.nav-link');
  function updateActiveNavigation() {
    const currentHash = window.location.hash || '#dashboard';
    navigationLinks.forEach((link) => {
      const isCurrent = link.getAttribute('href') === currentHash;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateActiveNavigation);
  updateActiveNavigation();

  if (detailsDialog) {
    detailsDialog.addEventListener('click', (event) => {
      if (event.target === detailsDialog) detailsDialog.close();
    });
  }

  populateDepartmentOptions();
  loadStudents();
})();
