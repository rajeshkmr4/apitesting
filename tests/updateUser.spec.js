const { test, expect, request } = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');

test.describe('Update User API Test', () => {
  let apiClient;
  let apiContext;
  let createdUser;

  test.beforeAll(async () => {
    apiClient = new ApiClient(request);
    apiContext = await apiClient.createContext();
    
    // Create a user first to update later
    const userData = apiClient.generateUserData();
    const response = await apiClient.createUser(apiContext, userData);
    createdUser = await response.json();
  });

  test('Update user details via API', async () => {
    const updateData = apiClient.generateUpdateData();
    
    const response = await apiClient.updateUser(apiContext, createdUser.id, updateData);
    expect(response.status()).toBe(200);
    
    const updatedUser = await response.json();
    expect(updatedUser.id).toBe(createdUser.id);
    expect(updatedUser.name).toBe(updateData.name);
    expect(updatedUser.email).toBe(updateData.email);
    expect(updatedUser.status).toBe(updateData.status)
    
    console.log('Updated User:', updatedUser);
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