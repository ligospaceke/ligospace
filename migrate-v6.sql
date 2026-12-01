-- Lets an admin show a member's links publicly even if they offer the children / vulnerable program.
ALTER TABLE profiles ADD COLUMN open INTEGER DEFAULT 0;
