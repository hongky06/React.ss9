type User = {
    id: number;
    name: string;
    email: string;
    age?: number;
};

type UserUpdates = Partial<Pick<User, "name" | "email" | "age">>;

function updateUser(user: User, updates: UserUpdates): User {
    return { ...user, ...updates };
}

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};

const updates = {
    name: "Alice Johnson",
};

const updatedUser = updateUser(user, updates);

console.log(updatedUser);

console.log(user);
