// Utility functions for generating synthetic data

export const generateHealthcareData = (count, settings) => {
  const data = [];
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Maria'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  const diagnoses = ['Hypertension', 'Diabetes Type 2', 'Anxiety Disorder', 'Migraine', 'Asthma', 'Depression', 'Arthritis', 'GERD'];
  const medications = ['Lisinopril', 'Metformin', 'Sertraline', 'Ibuprofen', 'Albuterol', 'Omeprazole', 'Atorvastatin', 'Losartan'];
  const providers = ['Dr. Anderson', 'Dr. Brown', 'Dr. Chen', 'Dr. Davis', 'Dr. Evans', 'Dr. Foster', 'Dr. Garcia', 'Dr. Harris'];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const patientId = `P${String(i + 1000).padStart(6, '0')}`;
    
    // Apply anonymization based on settings
    const name = settings.anonymizationLevel === 'high' 
      ? `${firstName[0]}*** ${lastName[0]}***`
      : `${firstName} ${lastName}`;

    data.push({
      patientId: patientId,
      name: name,
      dateOfBirth: generateRandomDate('1950-01-01', '2000-01-01'),
      diagnosis: diagnoses[Math.floor(Math.random() * diagnoses.length)],
      medication: medications[Math.floor(Math.random() * medications.length)],
      provider: providers[Math.floor(Math.random() * providers.length)],
      visitDate: generateRandomDate('2023-01-01', '2024-01-01'),
      severity: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]
    });
  }

  return data;
};

export const generateFinancialData = (count, settings) => {
  const data = [];
  const accountTypes = ['Checking', 'Savings', 'Credit Card', 'Investment', 'Loan'];
  const transactionTypes = ['Deposit', 'Withdrawal', 'Transfer', 'Payment', 'Interest'];
  const merchants = ['Amazon', 'Walmart', 'Starbucks', 'Shell', 'Target', 'McDonald\'s', 'Home Depot', 'CVS'];

  for (let i = 0; i < count; i++) {
    const accountId = `ACC${String(i + 100000).padStart(8, '0')}`;
    const amount = (Math.random() * 5000 - 1000).toFixed(2);
    
    data.push({
      accountId: accountId,
      transactionId: `TXN${String(i + 1000000).padStart(10, '0')}`,
      accountType: accountTypes[Math.floor(Math.random() * accountTypes.length)],
      transactionType: transactionTypes[Math.floor(Math.random() * transactionTypes.length)],
      amount: parseFloat(amount),
      merchant: merchants[Math.floor(Math.random() * merchants.length)],
      date: generateRandomDate('2023-01-01', '2024-01-01'),
      balance: (Math.random() * 50000).toFixed(2),
      status: ['Completed', 'Pending', 'Failed'][Math.floor(Math.random() * 3)]
    });
  }

  return data;
};

export const generatePersonalData = (count, settings) => {
  const data = [];
  const firstNames = ['Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Riley', 'Avery', 'Quinn', 'Sage', 'River'];
  const lastNames = ['Anderson', 'Thompson', 'Jackson', 'White', 'Harris', 'Martin', 'Lee', 'Clark', 'Lewis', 'Walker'];
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'company.com'];
  const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const userId = `U${String(i + 10000).padStart(8, '0')}`;
    
    // Apply anonymization
    const email = settings.anonymizationLevel === 'high'
      ? `user${i}@${domains[Math.floor(Math.random() * domains.length)]}`
      : `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domains[Math.floor(Math.random() * domains.length)]}`;

    const phone = settings.anonymizationLevel === 'high'
      ? `***-***-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`
      : `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    data.push({
      userId: userId,
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      age: Math.floor(Math.random() * 50) + 18,
      city: cities[Math.floor(Math.random() * cities.length)],
      joinDate: generateRandomDate('2020-01-01', '2024-01-01'),
      status: ['Active', 'Inactive', 'Suspended'][Math.floor(Math.random() * 3)]
    });
  }

  return data;
};

const generateRandomDate = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const randomTime = startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime());
  return new Date(randomTime).toISOString().split('T')[0];
};