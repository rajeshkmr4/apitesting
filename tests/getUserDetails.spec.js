const { test, expect, request } = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');

test.describe('Get User Details API Test', () => {
  let apiClient;
  let apiContext;
  let createdUser;

  test.beforeAll(async () => {
    apiClient = new ApiClient(request);
    apiContext = await apiClient.createContext();
    
    // Create a user first to get details later
    const userData = apiClient.generateUserData();
    const response = await apiClient.createUser(apiContext, userData);
    createdUser = await response.json();
  });

  test('Get user details via API', async () => {
    const response = await apiClient.getUser(apiContext, createdUser.id);
    expect(response.status()).toBe(200);
    
    const userDetails = await response.json();
    expect(userDetails.id).toBe(createdUser.id);
    expect(userDetails.name).toBe('Tenali Ramakrishna');
    expect(userDetails.email).toBe(createdUser.email);
    expect(userDetails.gender).toBe(createdUser.gender);
    expect(userDetails.status).toBe(createdUser.status);
    
    console.log('Retrieved User Details:', userDetails);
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