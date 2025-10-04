import { useState } from 'react'
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
// import { addTask, deleteTask, fetchTasks, updateTask } from './api'

function Dashboard() {
    // const queryClient = useQueryClient();
    // const { data: tasks = [], isLoading } = useQuery({
    //   queryKey: ['taskitems'],
    //   queryFn: fetchTasks,
    // });

    // const addTaskMutation = useMutation({
    //   mutationFn: addTask,
    //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ['taskitems'] }),
    // });

    // const updateTaskMutation = useMutation({
    //   mutationFn: updateTask,
    //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ['taskitems'] }),
    // })

    // const deleteTaskMutation = useMutation({
    //   mutationFn: deleteTask,
    //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ['taskitems'] }),
    // })

    // const [title, setTitle] = useState('');
    // const [description, setDescription] = useState('');

    // const handleAdd = (e) => {
    //   e.preventDefault();
    //   addTaskMutation.mutate({ title, description, isCompleted: false });
    //   setTitle('');
    //   setDescription('');
    // }

    // const toggleComplete = (task) => {
    //   updateTaskMutation.mutate({ ...task, isCompleted: !task.isCompleted });
    // }

    // const handleDelete = (id) => {
    //   deleteTaskMutation.mutate(id);
    // }

    // if (isLoading) return <div>Loading tasks...</div>;

    const [tasks, setTasks] = useState([
        { id: 1, title: 'Learn React', description: 'Understand hooks and components', isCompleted: false, priority: 'High' },
        { id: 2, title: 'Build UI', description: 'Redesign the task list layout', isCompleted: true, priority: 'Medium' },
        { id: 3, title: 'Add Animations', description: 'Use Framer Motion for transitions', isCompleted: false, priority: 'Low' },
    ]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Low');

    const handleAdd = (e) => {
        e.preventDefault();
        const newTask = {
            id: Date.now(),
            title,
            description,
            isCompleted: false,
            priority,
        };
        setTasks([...tasks, newTask]);
        setTitle('');
        setDescription('');
        setPriority('Low');
    };

    const toggleComplete = (taskId) => {
        setTasks(
            tasks.map((t) =>
                t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
            )
        );
    };

    const handleDelete = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <div className="">
            <button className='px-5 py-3 bg-white shadow-lg rounded-lg font-bold text-sm mb-5'>ADD TASK</button>
            <form onSubmit={handleAdd} className="flex flex-col gap-2 mb-6 max-w-xl">
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="border rounded p-2"
                />
                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="border rounded p-2"
                />
                <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                    Add Task
                </button>
            </form>
            
            <div className='p-5 bg-white shadow-lg rounded-lg'>
                <p className='font-bold mb-3'>To-Do</p>
                <div className='grid grid-cols-3 gap-3 mb-3'>
                    {tasks.map((t) => (
                        <div
                            key={t.id}
                            className={`p-5 rounded shadow-sm ${t.isCompleted ? 'bg-green-100' : 'bg-gray-100'
                                }`}
                        >
                            <div className='mb-3'>
                                <h2 className={`font-semibold ${t.isCompleted ? 'line-through text-gray-500' : ''}`}>
                                    {t.title}
                                </h2>
                                <p className="text-sm text-gray-600">{t.description}</p>
                                <div className='flex'>
                                    <p className="text-xs mt-1 mr-2">Priority: <span className="font-medium">{t.priority}</span></p>
                                    <p className='text-xs mt-1'>Status: <span className="font-medium">{t.isCompleted ? 'Completed' : 'Pending'}</span></p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => toggleComplete(t.id)}
                                    className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                                >
                                    Toggle
                                </button>
                                <button
                                    onClick={() => handleDelete(t.id)}
                                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
