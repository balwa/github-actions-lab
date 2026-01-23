import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from './App'

// Mock fetch
global.fetch = vi.fn()

describe('TaskFlow App', () => {
    beforeEach(() => {
        fetch.mockReset()
    })

    it('renders the app header', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([])
        })

        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('TaskFlow')).toBeInTheDocument()
        })
    })

    it('shows tagline', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([])
        })

        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('GitHub Actions Demo Project')).toBeInTheDocument()
        })
    })

    it('displays tasks from API', async () => {
        const mockTasks = [
            { id: 1, title: 'Test Task 1', completed: false },
            { id: 2, title: 'Test Task 2', completed: true }
        ]

        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve(mockTasks)
        })

        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('Test Task 1')).toBeInTheDocument()
            expect(screen.getByText('Test Task 2')).toBeInTheDocument()
        })
    })

    it('shows empty state when no tasks', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([])
        })

        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('No tasks yet. Add one above!')).toBeInTheDocument()
        })
    })

    it('has an input field for new tasks', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([])
        })

        render(<App />)

        await waitFor(() => {
            expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument()
        })
    })

    it('has an add button', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([])
        })

        render(<App />)

        await waitFor(() => {
            expect(screen.getByRole('button', { name: 'Add Task' })).toBeInTheDocument()
        })
    })
})
