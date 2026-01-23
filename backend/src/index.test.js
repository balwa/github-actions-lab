const request = require('supertest');
const { app, resetTasks } = require('./index');

describe('TaskFlow API', () => {
    beforeEach(() => {
        resetTasks();
    });

    describe('GET /api/health', () => {
        it('returns healthy status', async () => {
            const res = await request(app).get('/api/health');
            expect(res.status).toBe(200);
            expect(res.body.status).toBe('healthy');
            expect(res.body).toHaveProperty('timestamp');
        });
    });

    describe('GET /api/tasks', () => {
        it('returns empty array initially after reset', async () => {
            const res = await request(app).get('/api/tasks');
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });
    });

    describe('POST /api/tasks', () => {
        it('creates a new task', async () => {
            const res = await request(app)
                .post('/api/tasks')
                .send({ title: 'Test Task' });
            expect(res.status).toBe(201);
            expect(res.body.title).toBe('Test Task');
            expect(res.body.completed).toBe(false);
        });

        it('returns 400 for empty title', async () => {
            const res = await request(app)
                .post('/api/tasks')
                .send({ title: '' });
            expect(res.status).toBe(400);
        });
    });

    describe('PUT /api/tasks/:id', () => {
        it('updates task completion status', async () => {
            // First create a task
            const createRes = await request(app)
                .post('/api/tasks')
                .send({ title: 'Update me' });

            const res = await request(app)
                .put(`/api/tasks/${createRes.body.id}`)
                .send({ completed: true });

            expect(res.status).toBe(200);
            expect(res.body.completed).toBe(true);
        });

        it('returns 404 for non-existent task', async () => {
            const res = await request(app)
                .put('/api/tasks/9999')
                .send({ completed: true });
            expect(res.status).toBe(404);
        });
    });

    describe('DELETE /api/tasks/:id', () => {
        it('deletes a task', async () => {
            const createRes = await request(app)
                .post('/api/tasks')
                .send({ title: 'Delete me' });

            const res = await request(app).delete(`/api/tasks/${createRes.body.id}`);
            expect(res.status).toBe(204);
        });
    });
});
