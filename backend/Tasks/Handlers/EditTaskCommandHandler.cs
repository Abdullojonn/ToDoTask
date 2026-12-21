using ToDoApp.Data;
using ToDoApp.Users.IdAcess;
using ToDoApp.Projects;

namespace ToDoApp.Tasks.Handlers;

public class EditTaskCommandHandler(ITaskStorage taskStorage, ICurrentUserContext currentUserContext, Logger logger, AppDbContext appDbContext, ProjectAccessChecker projectAccessChecker)
{
    public async Task EditTask(int id, EditTaskCommand editTaskCommand)
    {
        var task = await taskStorage.GetByIdAsync(id);

        if(task == null)
        {
            throw new ArgumentException($"Задача с id {id} не найдена");
        }

        if(task.ProjectId == null && !currentUserContext.IsAdmin())
        {
            throw new UnauthorizedAccessException("Недостаточно прав");
        }

        else if(task.ProjectId != null)
        {
            await projectAccessChecker.EnsureAccessAsync(task.ProjectId.Value);
        }

        string title = editTaskCommand.Title.Trim();

        if(string.IsNullOrWhiteSpace(title) || title.Length > 200)
        {
            throw new ArgumentException("Название задачи должно содержать от 1 до 200 символов");
        }

        var deadline = editTaskCommand.DeadLine;
        if(deadline < DateTime.Now)
        {
            throw new ArgumentException("Дедлайн не может быть в прошлом");
        }

        string? description = editTaskCommand.Description?.Trim();

        if (description != null && description.Length > 200)
        {
            throw new ArgumentException("Описание задачи не может быть длиннее 200 символов");
        }

        task.Title = title;
        task.DeadLine = deadline;
        task.Done = editTaskCommand.Done;
        task.Description = description;

        logger.LogInfo($"Изменена задача {task.Id} от пользователья {currentUserContext.GetRequiredUserId()}");

        await appDbContext.SaveChangesAsync();
    }
}