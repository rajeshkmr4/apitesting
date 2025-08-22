# GoREST API + UI Testing with Playwright

## Setup Instructions

1. **Get API Token**: Visit https://gorest.co.in/ and get a valid API token
2. **Update Token**: Replace `YOUR_VALID_TOKEN_HERE` in `utils/apiClient.js` with your token
3. **Install Dependencies**: `npm install`

## Project Structure (POM Pattern)

```
apitesting/
├── pages/           # Page Object Models
│   ├── homePage.js  # HomePage interactions
│   └── usersPage.js # UsersPage interactions
├── tests/           # Test files
│   ├── api.spec.js      # Pure API tests
│   ├── ui.spec.js       # Pure UI tests
│   └── integrated.spec.js # API + UI integration tests
├── utils/           # Utilities
│   └── apiClient.js # API operations wrapper
└── playwright.config.js # Playwright configuration
```

## Running Tests

```bash
# Run all tests
npx playwright test

# Run individual API test scenarios
npx playwright test tests/createUser.spec.js
npx playwright test tests/getUserDetails.spec.js
npx playwright test tests/updateUser.spec.js
npx playwright test tests/deleteUser.spec.js

# Run nested resource tests
npx playwright test tests/createPost.spec.js
npx playwright test tests/createComment.spec.js
npx playwright test tests/createTodo.spec.js

# Run pagination and UI tests
npx playwright test tests/pagination.spec.js
npx playwright test tests/ui.spec.js
npx playwright test tests/apiUiIntegration.spec.js

# Run with UI mode
npx playwright test --ui

# Generate HTML report
npx playwright show-report
```

## Test Scenarios Covered

### Core User API Tests
- **createUser.spec.js** - ✅ Create a new user via API
- **getUserDetails.spec.js** - ✅ Get user details via API
- **updateUser.spec.js** - ✅ Update user details via API
- **deleteUser.spec.js** - ✅ Delete user via API

### Nested Resource API Tests
- **createPost.spec.js** - ✅ Create user posts via API
- **createComment.spec.js** - ✅ Create post comments via API
- **createTodo.spec.js** - ✅ Create user todos via API

### Advanced API Tests
- **pagination.spec.js** - ✅ Test pagination with page/per_page parameters

### UI Tests (`ui.spec.js`)
- ✅ Navigate to GoREST homepage
- ✅ Explore API documentation
- ✅ Check users section

### Integration Tests (`apiUiIntegration.spec.js`)
- ✅ Create user via API + verify on UI
- ✅ Update user via API + verify changes
- ✅ Full API-UI integration workflow

## Key Features

- **POM Pattern**: Clean separation of page interactions
- **Object Repository**: Centralized selectors in page classes
- **Error Handling**: Graceful handling of API token issues
- **Reusable Components**: ApiClient for consistent API operations
- **Integration Testing**: Combines API operations with UI verification