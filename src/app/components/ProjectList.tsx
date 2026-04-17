'use client';

import { useEffect, useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';

type Project = {
  id: string;
  name: string;
  code: string;
  description?: string;
};

type Task = {
  id: string;
  project_id: string;
  name: string;
  description?: string;
  estimated_hours?: number;
  status: string;
};

export default function ProjectList() {
  const supabase = createBrowserClient(
    "https://yymzgajorralasxfyfma.supabase.co",
    "sb_publishable_GUIrYrqG8K5wgBCXV5oNZg_V2BmvWpL"
  );

  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);

    const { data: pData } = await supabase
      .from('projects')
      .select('*')
      .eq('is_active', true)
      .order('name');

    const { data: tData } = await supabase
      .from('tasks')
      .select('*')
      .eq('is_active', true)
      .order('name');

    setProjects(pData || []);
    setTasks(tData || []);
    setLoading(false);
  };

  // Naloži podatke ob prvem odprtju
  useEffect(() => {
    loadData();
  }, []);

  const getTasksForProject = (projectId: string) => {
    return tasks.filter(t => t.project_id === projectId);
  };

  return (
    <div>
      {/* Gumb Osveži */}
      <div className="flex justify-end mb-6">
        <button
          onClick={loadData}
          disabled={loading}
          className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium disabled:bg-gray-400"
        >
          {loading ? 'Osvežujem...' : '🔄 Osveži podatke'}
        </button>
      </div>

      {/* Seznam projektov */}
      <div className="space-y-12">
        {projects.length === 0 ? (
          <p className="text-gray-500 text-center py-10">
            Še nimate dodanih projektov.
          </p>
        ) : (
          projects.map((project) => {
            const projectTasks = getTasksForProject(project.id);

            return (
              <div key={project.id} className="border border-gray-200 rounded-3xl p-8 bg-white">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-semibold">{project.name}</h2>
                    <p className="text-blue-600 font-mono mt-1">{project.code}</p>
                    {project.description && <p className="text-gray-600 mt-2">{project.description}</p>}
                  </div>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl text-sm font-medium">
                    + Nov delovni podstavek
                  </button>
                </div>

                {projectTasks.length === 0 ? (
                  <p className="text-gray-400 italic pl-4">Za ta projekt še nimate delovnih podstavkov.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                    {projectTasks.map((task) => (
                      <div key={task.id} className="border p-5 rounded-2xl hover:shadow-sm">
                        <h3 className="font-medium">{task.name}</h3>
                        {task.description && <p className="text-sm text-gray-600 mt-1">{task.description}</p>}
                        {task.estimated_hours && (
                          <p className="text-sm text-gray-500 mt-1">Predvideno: {task.estimated_hours} ur</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}