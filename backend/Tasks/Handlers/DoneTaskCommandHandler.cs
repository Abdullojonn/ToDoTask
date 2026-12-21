using ToDoApp.Data;
using ToDoApp.Users.IdAcess;
using ToDoApp.Projects;

namespace ToDoApp.Tasks.Handlers;

public class DoneTaskCommandHandler(ITaskStorage taskStorage, ICurrentUserContext userContext, Logger logger, AppDbContext context, ProjectAccessChecker projectAccessChecker)
{
    public async Task DoneTask(int id)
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
        
        logger.LogInfo($"Пользователь {userContext.GetRequiredUserId()} отметил задачу {id}");
        
        task.Done = true;
        
        await context.SaveChangesAsync();
    }

}