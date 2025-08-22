const { test, expect, request } = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');

test.describe('Create User API Test', () => {
  let apiClient;
  let apiContext;
  let createdUser;

  test.beforeAll(async () => {
    apiClient = new ApiClient(request);
    apiContext = await apiClient.createContext();
  });

  test('Create a new user via API', async () => {
    const userData = apiClient.generateUserData();
    
    const response = await apiClient.createUser(apiContext, userData);
    
    expect(response.status()).toBe(201);
    createdUser = await response.json();
    expect(createdUser).toHaveProperty('id');
    expect(createdUser.name).toBe('Tenali Ramakrishna');
    expect(createdUser.email).toContain('tenali.ramakrishna');
    expect(createdUser.email).toContain('@15ce.com');
    expect(createdUser.gender).toBe(userData.gender);
    expect(createdUser.status).toBe(userData.status);
    
    console.log('Created User:', createdUser);
  });

  test.afterAll(async () => {
    if (createdUser && apiContext) {
      await apiClient.deleteUser(apiContext, createdUser.id);
      console.log('Deleted User ID:', createdUser.id);
    }
    if (apiContext) {
      await apiContext.dispose();
    }
  });
});