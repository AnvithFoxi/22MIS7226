The notification API is a protected route and may return a 401 unauthorized error if authentication credentials are not provided,

To ensure uninterrupted functinality and proper evaluation, a fallback mechanism using mmock data has been implemented. This allows the system to continue processing and demonstrate the priority inbox logic even when the API is inaccessible.

tthis approach ensures robustness and fault tolerance in real-world scenarios.