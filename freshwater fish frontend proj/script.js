function scrollToForm() {
  document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
}

function submitForm() {
  // Mock result after submission
  const result = {
    disease: 'Ichthyophthirius (White Spot Disease)',
    description: 'A common parasitic infection in fish causing white spots on the skin.',
    treatment: 'Increase water temperature and use anti-parasitic medication.'
  };

  // Update result section with mock data
  document.getElementById('disease-name').textContent = result.disease;
  document.getElementById('disease-description').textContent = result.description;
  document.getElementById('disease-treatment').textContent = result.treatment;

  // Display the result section
  document.getElementById('result-section').style.display = 'block';

  // Optionally scroll to the result section
  document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });
}