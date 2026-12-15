using Microsoft.AspNetCore.Mvc;
using ToDoApp.Users.IdAcess;
using ToDoApp.Projects;

namespace ToDoApp.Tasks.Handlers;

public class SearchTasksCommandHandler(ITaskStorage taskStorage, ProjectAccessChecker projectAccessChecker)
{
    public async Task<List<TaskResponse>> HandleCommand(string title, int projectId)
    {
        await projectAccessChecker.EnsureAccessAsync(projectId);
        
        var found = await taskStorage.FindTaskAsync(title, projectId);
        
        var responses = found
            .Select(task => TaskMapping.MapToResponse(task))
            .ToList();

        return responses;
    }
}