import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addTask, deleteTask, fetchTasks, updateTask } from '../api/task'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';
import { Button } from "@/components/ui/button";
import { Lock, LockOpen, Edit2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';

const Dashboard = () => {
    const queryClient = useQueryClient();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const { data: tasks = [], isLoading } = useQuery({
        queryKey: ['taskitems'],
        queryFn: fetchTasks,
    });

    const addTaskMutation = useMutation({
        mutationFn: addTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['taskitems'] });
            toast.success("Task created successfully");
        }
    });

    const updateTaskMutation = useMutation({
        mutationFn: updateTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['taskitems'] });
            toast.success("Task updated successfully");
        },
    })

    const deleteTaskMutation = useMutation({
        mutationFn: deleteTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['taskitems'] });
            toast.error("Task deleted");
        }
    })

    const handleSubmit = (e) => {
        e.preventDefault();

        if (selectedTask) {
            updateTaskMutation.mutate(
                { ...selectedTask, title, description, priority },
                {
                    onSuccess: () => {
                        setIsDialogOpen(false);
                        setSelectedTask(null);
                        setTitle('');
                        setDescription('');
                        setPriority('');
                    },
                }
            );
        } else {
            addTaskMutation.mutate(
                { title, description, priority, isCompleted: false },
                {
                    onSuccess: () => {
                        setIsDialogOpen(false);
                        setTitle('');
                        setDescription('');
                        setPriority('');
                    },
                }
            );
        }
    }

    const toggleComplete = (task) => {
        updateTaskMutation.mutate({ ...task, isCompleted: !task.isCompleted });
    }

    const handleDelete = (id) => {
        deleteTaskMutation.mutate(id);
    }

    const handleOpenActionModal = (t) => {
        if (t) {
            setSelectedTask(t);
            setTitle(t.title);
            setDescription(t.description);
            setPriority(t.priority);
            setIsDialogOpen(true);
        } else {
            setSelectedTask(null);
            setTitle('');
            setDescription('');
            setPriority('');
            setIsDialogOpen(true);
        }
    }

    if (isLoading) return <div>Loading tasks...</div>;

    return (
        <>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{selectedTask ? 'Edit Task' : 'Add New Task'}</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-4">
                        <Input
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="border rounded p-2"
                        />
                        <Input
                            type="text"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="border rounded p-2"
                        />
                        <Select value={priority} onValueChange={(val) => setPriority(val)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Priority</SelectLabel>
                                    <SelectItem value="Low">Low</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <DialogFooter>
                            <Button
                                type="submit"
                                className="bg-blue-500 text-white hover:bg-blue-600"
                            >
                                Save
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
            <div className='p-5 bg-white shadow-lg rounded-lg'>
                <div className='flex justify-between mb-5'>
                    <p className='font-bold mb-3'>To-Do</p>
                    <Button
                        variant="outline"
                        className="rounded-full hover:cursor-pointer"
                        onClick={() => handleOpenActionModal(null)}
                        title="Add New Task"
                        size="icon"
                    >
                        <Plus />
                    </Button>
                </div>
                <div className='grid grid-cols-3 gap-3 mb-3'>
                    {tasks.map((t) => (
                        <div
                            key={t.id}
                            className={`p-5 rounded shadow-sm ${t.isCompleted ? 'bg-green-100' : 'bg-gray-100'
                                }`}
                        >
                            <div className='mb-3'>
                                <div className='flex justify-between items-center'>
                                    <h2 className={`font-semibold ${t.isCompleted ? 'line-through text-gray-500' : ''}`}>
                                        {t.title}
                                    </h2>
                                    <Button
                                        onClick={() => handleOpenActionModal(t)}
                                        size="icon-sm"
                                        variant="link"
                                        className="hover:cursor-pointer"
                                    >
                                        <Edit2></Edit2>
                                    </Button>
                                </div>
                                <p className="text-sm text-gray-600">{t.description}</p>
                                <div className='flex'>
                                    <p className="text-xs mt-1 mr-2">Priority: <span className="font-medium">{t.priority}</span></p>
                                    <p className='text-xs mt-1'>Status: <span className="font-medium">{t.isCompleted ? 'Completed' : 'Pending'}</span></p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="hover:cursor-pointer"
                                    onClick={() => toggleComplete(t)}
                                >
                                    {t.isCompleted ?
                                        <LockOpen />
                                        : <Lock />}
                                </Button>
                                <Button
                                    onClick={() => handleDelete(t.id)}
                                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 hover:cursor-pointer"
                                >
                                    Delete
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Dashboard;
