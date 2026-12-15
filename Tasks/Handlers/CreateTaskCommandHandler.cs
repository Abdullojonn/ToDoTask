using ToDoApp.Users.IdAcess;
using ToDoApp.Projects;
namespace ToDoApp.Tasks.Handlers;

public class CreateTaskCommandHandler(ITaskStorage storage, Logger logger, ICurrentUserContext userContext, ProjectAccessChecker projectAccessChecker)
{
    public async Task<TaskResponse> HandleCommand(CreateTaskCommand createTaskCommand)
    {
        await projectAccessChecker.EnsureAccessAsync(createTaskCommand.ProjectId);

        string title = createTaskCommand.Title.Trim();

        if(string.IsNullOrWhiteSpace(title) || title.Length > 200)
        {
            throw new ArgumentException("Название задачи должно содержать от 1 до 200 символов");
        }

        string? description = createTaskCommand.Description?.Trim();

        if (description != null && description.Length > 200)
        {
            throw new ArgumentException("Описание задачи не может быть длиннее 200 символов");
        }

        TodoTask task = new TodoTask();
        task.Title = title;
        task.CreatedAt = DateTime.Now;
        task.UserId = userContext.GetRequiredUserId();
        task.Description = description;
        task.ProjectId = createTaskCommand.ProjectId;

        DateTime deadline = createTaskCommand.DeadLine;

        if(deadline < DateTime.Now)
        {
            throw new ArgumentException("Дедлайн не может быть в прошлом");
        }

        task.DeadLine = deadline;

        await storage.SaveTaskAsync(task);
        logger.LogInfo($"Создана задача {task.Id} от пользователья {userContext.GetRequiredUserId()}");

        return new TaskResponse
        {
            Id = task.Id
        };
        
    }
}