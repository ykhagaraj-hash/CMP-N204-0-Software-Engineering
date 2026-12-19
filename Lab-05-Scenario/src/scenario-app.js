// LAB05 reference scenario: Student Support Request Tracker.
// This is a proposed practice scenario, not a confirmed official Lab 5 brief.

const requests = [
  {
    id: 1,
    studentName: 'Amit Kumar',
    category: 'IT Support',
    description: 'Unable to access the learning portal',
    status: 'Open'
  },
  {
    id: 2,
    studentName: 'Priya Singh',
    category: 'Course Enquiry',
    description: 'Request for timetable clarification',
    status: 'In Progress'
  }
];

function getAllRequests() {
  return requests;
}

function getRequestById(id) {
  return requests.find((request) => request.id === Number(id)) || null;
}

function createRequest(data) {
  if (!data || !data.studentName || !data.category || !data.description) {
    throw new Error('studentName, category and description are required');
  }

  const nextId = requests.length
    ? Math.max(...requests.map((request) => request.id)) + 1
    : 1;

  const request = {
    id: nextId,
    studentName: String(data.studentName).trim(),
    category: String(data.category).trim(),
    description: String(data.description).trim(),
    status: 'Open'
  };

  requests.push(request);
  return request;
}

function updateRequestStatus(id, status) {
  const allowedStatuses = ['Open', 'In Progress', 'Resolved'];
  if (!allowedStatuses.includes(status)) {
    throw new Error('Status must be Open, In Progress or Resolved');
  }

  const request = getRequestById(id);
  if (!request) return null;

  request.status = status;
  return request;
}

function deleteRequest(id) {
  const index = requests.findIndex((request) => request.id === Number(id));
  if (index === -1) return false;

  requests.splice(index, 1);
  return true;
}

module.exports = {
  getAllRequests,
  getRequestById,
  createRequest,
  updateRequestStatus,
  deleteRequest
};

if (require.main === module) {
  console.log('LAB05 Student Support Request Tracker reference model');
  console.log(JSON.stringify(getAllRequests(), null, 2));
}
