using ToDoApp.Users.IdAcess;
using ToDoApp.Projects;

namespace ToDoApp.Tasks.Handlers;

public class SearchOverdueTasksCommandHandler(ITaskStorage taskStorage, ICurrentUserContext userContext, ProjectAccessChecker projectAccessChecker)
{
    public async Task<List<TaskResponse>> HandleCommand(DateTime now, int projectId)
    {
        await projectAccessChecker.EnsureAccessAsync(projectId);
        
        var found = await taskStorage.SearchByDeadLineAsync(projectId, now);

        var responses = found
            .Select(task => TaskMapping.MapToResponse(task))
            .ToList();

        return responses;
    }
}