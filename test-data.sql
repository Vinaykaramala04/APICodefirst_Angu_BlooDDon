-- Test data for Blood Donation System
-- Run this in your SQL Server Management Studio

-- Insert test users
INSERT INTO Users (Username, Email, PasswordHash, Role, CreatedAt)
VALUES 
('admin', 'admin@test.com', 'AQAAAAEAACcQAAAAEJ4...', 'Admin', GETDATE()),
('donor1', 'donor1@test.com', 'AQAAAAEAACcQAAAAEJ4...', 'Donor', GETDATE()),
('donor2', 'donor2@test.com', 'AQAAAAEAACcQAAAAEJ4...', 'Donor', GETDATE());

-- Note: You'll need to hash the passwords properly using your API's password hashing
-- For testing, you can create users through your API's register endpoint

-- Insert test donation centers
INSERT INTO DonationCenters (CenterName, Address, Phone, IsActive)
VALUES 
('City Blood Bank', '123 Main St, City', '555-0101', 1),
('Hospital Blood Center', '456 Health Ave, City', '555-0102', 1),
('Community Blood Drive', '789 Community Rd, City', '555-0103', 1);

-- Insert test donors (after users are created)
INSERT INTO Donors (FirstName, LastName, BloodType, UserId)
VALUES 
('John', 'Doe', 'O+', 2),  -- Assuming UserId 2 is donor1
('Jane', 'Smith', 'A+', 3); -- Assuming UserId 3 is donor2

-- Insert test donation requests
INSERT INTO DonationRequests (PatientName, BloodTypeNeeded, UnitsNeeded, Status, RequestDate)
VALUES 
('Emergency Patient 1', 'O+', 2, 'Open', GETDATE()),
('Emergency Patient 2', 'A+', 1, 'Open', GETDATE()),
('Emergency Patient 3', 'B+', 3, 'Urgent', GETDATE());