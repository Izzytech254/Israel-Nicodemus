// Firestore Security Rules Verification Specification (Dirty Dozen Cases)
// Intended for verification against @firebase/rules-unit-testing in emulator environments.

export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    operation: 'list',
    path: 'portfolioMetrics',
    payload: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    operation: 'list',
    path: 'portfolioLikes',
    payload: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    operation: 'create',
    path: 'portfolioMetrics/arbitrary_metric',
    payload: { count: 1, updatedAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    operation: 'create',
    path: 'portfolioMetrics/hero',
    payload: { count: 500, updatedAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    operation: 'update',
    path: 'portfolioMetrics/hero',
    payload: { count: 999, updatedAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    operation: 'update',
    path: 'portfolioMetrics/hero',
    payload: { count: -1, updatedAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    operation: 'update',
    path: 'portfolioMetrics/hero',
    payload: { count: 2, updatedAt: 'REQUEST_TIME', shadowField: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    operation: 'update',
    path: 'portfolioMetrics/hero',
    payload: { count: 2, updatedAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    operation: 'delete',
    path: 'portfolioMetrics/hero',
    payload: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    operation: 'create',
    path: 'portfolioLikes/bad..id',
    payload: { visitorId: 'bad..id', createdAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    operation: 'create',
    path: 'portfolioLikes/visitor_123456',
    payload: { visitorId: 'other_999999', createdAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    operation: 'update',
    path: 'portfolioLikes/visitor_123456',
    payload: { visitorId: 'visitor_123456', createdAt: 'REQUEST_TIME' },
    expected: 'PERMISSION_DENIED',
  },
] as const;
