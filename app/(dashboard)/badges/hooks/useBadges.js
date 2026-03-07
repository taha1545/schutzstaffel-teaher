import { useState, useEffect, useCallback } from "react"
import { getAllBadges, createBadge, updateBadge, deleteBadge } from "@/services/badgeService"
import { getAllGoals } from "@/services/goalService"

export function useBadges() {
    //
    const [badges, setBadges] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [pagination, setPagination] = useState({ total: 0, limit: 8, pages: 1 })
    const [goals, setGoals] = useState([])

    const fetchBadges = useCallback(async (page) => {
        try {
            setLoading(true)
            const data = await getAllBadges(page)
            setBadges(data.badges || [])
            if (data.pagination) setPagination(data.pagination)
        } catch (err) {
            setError("Failed to load badges")
        } finally {
            setLoading(false)
        }
    }, [])

    const fetchGoals = useCallback(async () => {
        try {
            const data = await getAllGoals(1, 50)
            setGoals(data.goals || [])
        } catch (err) {
            console.error("Failed to load goals for badge mapping", err)
        }
    }, [])

    useEffect(() => {
        fetchBadges(currentPage)
    }, [currentPage, fetchBadges])

    useEffect(() => {
        fetchGoals()
    }, [fetchGoals])

    const handleCreate = async (formData) => {
        try {
            await createBadge(formData)
            fetchBadges(currentPage)
            return { success: true }
        } catch (err) {
            setError("Failed to create badge")
            return { success: false, error: err }
        }
    }

    const handleUpdate = async (id, formData) => {
        try {
            await updateBadge(id, formData)
            fetchBadges(currentPage)
            return { success: true }
        } catch (err) {
            setError("Failed to update badge")
            return { success: false, error: err }
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteBadge(id)
            setBadges(prev => prev.filter(b => b.id !== id))
            return { success: true }
        } catch (err) {
            setError("Failed to delete badge")
            return { success: false, error: err }
        }
    }

    return {
        badges,
        loading,
        error,
        setError,
        currentPage,
        setCurrentPage,
        pagination,
        goals,
        handleCreate,
        handleUpdate,
        handleDelete
    }
}
