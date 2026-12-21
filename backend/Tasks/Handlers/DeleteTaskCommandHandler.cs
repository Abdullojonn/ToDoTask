using Microsoft.AspNetCore.Mvc;
using ToDoApp.Projects;
using ToDoApp.Users;
using ToDoApp.Users.IdAcess;

namespace ToDoApp.Tasks.Handlers;

public class DeleteTaskCommandHandler(ITaskStorage taskStorage, ICurrentUserContext userContext, Logger logger, ProjectAccessChecker projectAccessChecker)
{
    public async Task<bool> DeleteTask(int id)
    {
        var task = await taskStorage.GetByIdAsync(id);
        if (task == null)
        {
            throw new ArgumentException($"Задача с id {id} не найдена");
        }

        if(task.ProjectId == null && !userContext.IsAdmin())
        {
            throw new UnauthorizedAccessException("Недостаточно прав");
        }

        else if(task.ProjectId != null)
        {
            await projectAccessChecker.EnsureAccessAsync(task.ProjectId.Value);
        }

        bool result = await taskStorage.RemoveTaskAsync(task);

        if (result)
        {
            logger.LogInfo($"Пользователь {userContext.GetRequiredUserId()} удалил задачу {id}");
        }
        
        return result;
    }
}