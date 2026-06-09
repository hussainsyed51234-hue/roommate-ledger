-- 1. Hubs Table (The shared groups like 'Apartment 4B' or 'Summer Trip')
CREATE TABLE hubs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    invite_code TEXT UNIQUE NOT NULL, -- Short code like 'ROOM-789' for joining
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Hub Members Table (Links people to a specific hub)
CREATE TABLE hub_members (
    id BIGSERIAL PRIMARY KEY,
    hub_id UUID REFERENCES hubs(id) ON DELETE CASCADE NOT NULL,
    user_name TEXT NOT NULL, -- Display name like 'Sam' or 'Jenny'
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Expenses Table (Logs every time someone buys something)
CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hub_id UUID REFERENCES hubs(id) ON DELETE CASCADE NOT NULL,
    description TEXT NOT NULL, -- e.g., 'Groceries', 'Electricity bill'
    amount DECIMAL(10,2) NOT NULL,
    paid_by_name TEXT NOT NULL, -- The member who paid for it
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);