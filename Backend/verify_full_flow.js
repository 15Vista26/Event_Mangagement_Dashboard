const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(body);
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ data: parsed, headers: res.headers });
                    } else {
                        reject({ response: { data: parsed, status: res.statusCode } });
                    }
                } catch (e) {
                    // console.log('Raw Body:', body);
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ data: body, headers: res.headers });
                    } else {
                        reject({ message: body, status: res.statusCode });
                    }
                }
            });
        });
        req.on('error', reject);
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function run() {
    try {
        const timestamp = Date.now();

        // 1. Register Organizer
        console.log('1. Registering Organizer...');
        const orgRes = await request({
            hostname: 'localhost', port: 5000, path: '/api/auth/register', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { username: 'Org_' + timestamp, email: 'org_' + timestamp + '@test.com', password: 'password123', role: 'organizer' });
        const orgToken = orgRes.data.token;
        console.log('   Organizer Registered. Token:', orgToken ? 'Yes' : 'No');

        // 2. Register User
        console.log('2. Registering User...');
        const userRes = await request({
            hostname: 'localhost', port: 5000, path: '/api/auth/register', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { username: 'User_' + timestamp, email: 'user_' + timestamp + '@test.com', password: 'password123', role: 'user' });
        const userToken = userRes.data.token;
        console.log('   User Registered. Token:', userToken ? 'Yes' : 'No');

        // 3. Create Event
        console.log('3. Creating Event...');
        const eventRes = await request({
            hostname: 'localhost', port: 5000, path: '/api/events', method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-auth-token': orgToken }
        }, { title: 'TestEvent', description: 'Desc', date: new Date().toISOString(), location: 'Loc', totalSeats: 10 });
        const eventId = eventRes.data._id;
        console.log('   Event Created:', eventId);

        // 4. Booking Event
        console.log('4. User Booking Event...');
        await request({
            hostname: 'localhost', port: 5000, path: `/api/events/${eventId}/register`, method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-auth-token': userToken }
        }, {});
        console.log('   Event Booked!');

        // 5. Verify Bookings
        console.log('5. Organizer Checking Bookings...');
        const bookingsRes = await request({
            hostname: 'localhost', port: 5000, path: `/api/bookings/event/${eventId}`, method: 'GET',
            headers: { 'x-auth-token': orgToken }
        });
        console.log('   Bookings Found:', bookingsRes.data.length);

        if (bookingsRes.data.length > 0 && bookingsRes.data[0].userId.email.includes('user_' + timestamp)) {
            console.log('SUCCESS: Booked user is visible!');
        } else {
            console.log('FAILURE: User not visible.');
            console.log(JSON.stringify(bookingsRes.data, null, 2));
        }

    } catch (err) {
        console.error('ERROR:', err.response ? err.response.data : err);
    }
}

run();
