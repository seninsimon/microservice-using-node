// Using native fetch

async function runTests() {
    const baseUrl = 'http://localhost:3000/api';

    console.log('--- Starting Verification ---');

    // 1. Create User
    console.log('\n1. Creating User...');
    const randomId = Math.floor(Math.random() * 10000);
    const userRes = await fetch(`${baseUrl}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: `Test User ${randomId}`, email: `test${randomId}@example.com` })
    });
    const user = await userRes.json();
    console.log('User Created:', user);

    if (!user.id) {
        console.error('Failed to create user');
        return;
    }

    // 2. Get User
    console.log(`\n2. Getting User ${user.id}...`);
    const getUserRes = await fetch(`${baseUrl}/users/${user.id}`);
    const fetchedUser = await getUserRes.json();
    console.log('User Fetched:', fetchedUser);

    // 3. Create Order
    console.log('\n3. Creating Order...');
    const orderRes = await fetch(`${baseUrl}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, product: 'MacBook Pro' })
    });
    const order = await orderRes.json();
    console.log('Order Created:', order);

    if (!order.id) {
        console.error('Failed to create order');
        return;
    }

    // 4. Get Order
    console.log(`\n4. Getting Order ${order.id}...`);
    const getOrderRes = await fetch(`${baseUrl}/orders/${order.id}`);
    const fetchedOrder = await getOrderRes.json();
    console.log('Order Fetched:', fetchedOrder);

    console.log('\n--- Verification Complete ---');
}

runTests().catch(console.error);
