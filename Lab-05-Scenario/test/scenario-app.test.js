const test = require('node:test');
const assert = require('node:assert/strict');

const {
  getAllRequests,
  getRequestById,
  createRequest,
  updateRequestStatus,
  deleteRequest
} = require('../src/scenario-app');

test('returns the initial support requests', () => {
  assert.ok(Array.isArray(getAllRequests()));
  assert.ok(getAllRequests().length >= 2);
});

test('finds an existing request by ID', () => {
  assert.equal(getRequestById(1).studentName, 'Amit Kumar');
});

test('returns null for an unknown request ID', () => {
  assert.equal(getRequestById(99999), null);
});

test('creates a request with Open status', () => {
  const request = createRequest({
    studentName: 'Test Student',
    category: 'General',
    description: 'Test request'
  });
  assert.equal(request.status, 'Open');
});

test('rejects a request with missing required fields', () => {
  assert.throws(() => createRequest({ studentName: 'Test Student' }));
});

test('updates a request status', () => {
  const request = createRequest({
    studentName: 'Status Test',
    category: 'IT Support',
    description: 'Status update test'
  });
  assert.equal(updateRequestStatus(request.id, 'Resolved').status, 'Resolved');
});

test('deletes an existing request', () => {
  const request = createRequest({
    studentName: 'Delete Test',
    category: 'Other',
    description: 'Delete test'
  });
  assert.equal(deleteRequest(request.id), true);
  assert.equal(getRequestById(request.id), null);
});
