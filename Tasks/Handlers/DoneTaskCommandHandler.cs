using ToDoApp.Data;
using ToDoApp.Users.IdAcess;

namespace ToDoApp.Tasks.Handlers;

public class DoneTaskCommandHandler(ITaskStorage taskStorage, ICurrentUserContext userContext, Logger logger, AppDbContext context)
{
    public async Task DoneTask(int id)
    {
        var task = await taskStorage.GetByIdAsync(id);
        if (task == null)
        {
            throw new ArgumentException($"Задача с id {id} не найдена");
        }

        if (task.UserId != userContext.GetRequiredUserId())
        {
            throw new ArgumentException($"Задача с id {id} не принадлежит пользователю {userContext.GetRequiredUserId()}");
        }
        
        logger.LogInfo($"Пользователь {userContext.GetRequiredUserId()} отметил задачу {id}");
        
        task.Done = true;
        
        await context.SaveChangesAsync();
    }

}