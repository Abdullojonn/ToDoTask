using ToDoApp.Projects;
using ToDoApp.Users.IdAcess;

namespace ToDoApp.Tasks.Handlers;

public class GetTasksCommandHandler(ITaskStorage taskStorage, ProjectAccessChecker projectAccessChecker)
{
    public async Task<List<TaskResponse>> Get(int projectId)
    {
        await projectAccessChecker.EnsureAccessAsync(projectId);

        List<TodoTask> tasks = await taskStorage.LoadTaskByProjectIdAsync(projectId);

        var responses = tasks
            .Select(task => TaskMapping.MapToResponse(task))
            .ToList();

        return responses;
    }
}