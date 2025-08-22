const { test, expect, request } = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');

test.describe('Delete User API Test', () => {
  let apiClient;
  let apiContext;
  let createdUser;

  test.beforeAll(async () => {
    apiClient = new ApiClient(request);
    apiContext = await apiClient.createContext();
    
    // Create a user first to delete later
    const userData = apiClient.generateUserData();
    const response = await apiClient.createUser(apiContext, userData);
    createdUser = await response.json();
    console.log('Created user for deletion test:', createdUser);
  });

  test('Delete user via API', async () => {
    const response = await apiClient.deleteUser(apiContext, createdUser.id);
    expect(response.status()).toBe(204);
    
    // Verify user is deleted by trying to get it
    const verifyResponse = await apiClient.getUser(apiContext, createdUser.id);
    expect(verifyResponse.status()).toBe(404);
    
    console.log('Successfully deleted user ID:', createdUser.id);
  });

  test.afterAll(async () => {
    if (apiContext) {
      await apiContext.dispose();
    }
  });
});