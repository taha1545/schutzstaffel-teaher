import { useState, useEffect, useCallback } from "react";
import { getAllTasks, createTask, updateTask, deleteTask, assignTask } from "@/services/taskService";
import { getTeacher } from "@/services/teacherService";
import { getFilteredUsers, searchUsers, getUsersByGoal } from "@/services/userService";
import { getAllGoals } from "@/services/goalService";

const INITIAL_TASK_STATE = {
    title: "",
    description: "",
    deadline: "",
    taskKey: "",
    isUsedKey: false,
    xpPoints: 0,
    goalId: "no-goal",
};

export function useTasks() {
    const [currentTeacher, setCurrentTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [tasks, setTasks] = useState([]);
    const [goals, setGoals] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [dialogOpen, setDialogOpen] = useState({ create: false, edit: false, assign: false, delete: false });
    const [formData, setFormData] = useState(INITIAL_TASK_STATE);
    const [selectedTask, setSelectedTask] = useState(null);

    const [assignUsers, setAssignUsers] = useState([]);
    const [selectedUserIds, setSelectedUserIds] = useState([]);
    const [assignSearch, setAssignSearch] = useState("");
    const [assignGrade, setAssignGrade] = useState("all");
    const [assignDomain, setAssignDomain] = useState("all");
    const [loadingUsers, setLoadingUsers] = useState(false);

    const fetchTasks = async (currentPage) => {
        try {
            const res = await getAllTasks(currentPage, 15);
            setTasks(res.tasks || res.data?.tasks || []);
            const meta = res.pagination || res.meta;
            if (meta) setTotalPages(meta.pages || Math.ceil(meta.total / meta.limit) || 1);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchInitialData = useCallback(async () => {
        setLoading(true);
        try {
            const teacherRes = await getTeacher();
            setCurrentTeacher(teacherRes.teacher);
            await fetchTasks(1);
            const goalsRes = await getAllGoals(1, 30);
            setGoals(goalsRes.goals || goalsRes.data?.goals || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInitialData();
    }, [fetchInitialData]);

    const handleCreate = async () => {
        if (!formData.title || !formData.description) return;
        setIsSubmitting(true);
        try {
            const payload = {
                title: formData.title,
                description: formData.description,
                isUsedKey: formData.isUsedKey,
                taskKey: formData.isUsedKey ? formData.taskKey : null,
                goalId: formData.goalId === "no-goal" ? null : parseInt(formData.goalId, 10),
                xpPoints: Number(formData.xpPoints) || 0,
                deadline: formData.deadline || null,
            };
            await createTask(payload);
            setDialogOpen(prev => ({ ...prev, create: false }));
            setFormData(INITIAL_TASK_STATE);
            fetchTasks(1);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdate = async () => {
        if (!selectedTask) return;
        setIsSubmitting(true);
        try {
            const payload = { title: formData.title };
            if (formData.description?.trim()) payload.description = formData.description;
            payload.isUsedKey = !!formData.isUsedKey;
            if (formData.isUsedKey && formData.taskKey?.trim()) payload.taskKey = formData.taskKey;
            if (formData.goalId && formData.goalId !== "no-goal") payload.goalId = parseInt(formData.goalId, 10);
            payload.xpPoints = Number(formData.xpPoints) || 0;
            if (formData.deadline?.trim()) payload.deadline = formData.deadline;
            await updateTask(selectedTask, payload);
            setDialogOpen(prev => ({ ...prev, edit: false }));
            fetchTasks(page);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedTask) return;
        try {
            await deleteTask(selectedTask);
            setTasks(prev => prev.filter(t => t.id !== selectedTask.id));
            setDialogOpen(prev => ({ ...prev, delete: false }));
        } catch (err) {
            console.error(err);
        }
    };

    const fetchUsersForAssignment = useCallback(async () => {
        setLoadingUsers(true);
        try {
            let users = [];
            if (assignSearch.trim().length > 1) {
                const res = await searchUsers(assignSearch.trim());
                users = res.users || res.data?.users || [];
            } else if (selectedTask?.goalId) {
                const res = await getUsersByGoal(selectedTask.goalId);
                users = res.users || res.data?.users || [];
            } else {
                const params = {};
                if (assignGrade !== "all") params.grade = assignGrade;
                if (assignDomain !== "all") params.domain = assignDomain;
                params.limit = 50;
                const res = await getFilteredUsers(params);
                users = res.users || res.data?.users || [];
            }
            setAssignUsers(users);
        } catch (err) {
            console.error(err);
            setAssignUsers([]);
        } finally {
            setLoadingUsers(false);
        }
    }, [assignSearch, assignGrade, assignDomain, selectedTask?.goalId]);

    useEffect(() => {
        if (dialogOpen.assign) {
            const timeoutId = setTimeout(() => fetchUsersForAssignment(), 300);
            return () => clearTimeout(timeoutId);
        }
    }, [dialogOpen.assign, assignSearch, assignGrade, assignDomain, selectedTask?.goalId, fetchUsersForAssignment]);

    const handleAssignSubmit = async () => {
        if (!selectedTask || selectedUserIds.length === 0) return;
        setIsSubmitting(true);
        try {
            await assignTask(selectedTask, selectedUserIds);
            setDialogOpen(prev => ({ ...prev, assign: false }));
            setSelectedUserIds([]);
            setAssignSearch("");
            setAssignGrade("all");
            setAssignDomain("all");
            fetchTasks(page);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const openEditModal = (task) => {
        setSelectedTask(task);
        setFormData({
            title: task.title || "",
            description: task.description || "",
            deadline: task.deadline ? task.deadline.split("T")[0] : "",
            taskKey: task.taskKey || "",
            isUsedKey: !!task.isUsedKey,
            xpPoints: task.xpPoints || 0,
            goalId: task.goalId || "no-goal",
        });
        setDialogOpen(prev => ({ ...prev, edit: true }));
    };

    const toggleUserSelection = (userId) => {
        setSelectedUserIds(prev =>
            prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
        );
    };

    const toggleAllUsers = () => {
        if (selectedUserIds.length === assignUsers.length && assignUsers.length > 0) {
            setSelectedUserIds([]);
        } else {
            setSelectedUserIds(assignUsers.map(u => u.id));
        }
    };

    return {
        currentTeacher,
        loading,
        isSubmitting,
        tasks,
        goals,
        page,
        setPage,
        totalPages,
        fetchTasks,
        dialogOpen,
        setDialogOpen,
        formData,
        setFormData,
        selectedTask,
        setSelectedTask,
        assignUsers,
        selectedUserIds,
        setSelectedUserIds,
        assignSearch,
        setAssignSearch,
        assignGrade,
        setAssignGrade,
        assignDomain,
        setAssignDomain,
        loadingUsers,
        handleCreate,
        handleUpdate,
        handleDelete,
        handleAssignSubmit,
        openEditModal,
        toggleUserSelection,
        toggleAllUsers,
        INITIAL_TASK_STATE,
    };
}
