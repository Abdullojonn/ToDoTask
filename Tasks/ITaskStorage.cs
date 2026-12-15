using System.Reflection.Metadata;

namespace ToDoApp.Tasks;

public interface ITaskStorage
{
    Task<TodoTask?> GetByIdAsync(int id);

    Task<List<TodoTask>> LoadTaskAsync();

    Task SaveTaskAsync(TodoTask task);

    Task<bool> RemoveTaskAsync(TodoTask task);

    Task<List<TodoTask>> FindTaskAsync(string title, int projectId);

    Task<List<TodoTask>> LoadTaskByUserIdAsync(int userId);

    Task<List<TodoTask>> SearchByDeadLineAsync(int projectId, DateTime now);

    Task<List<TodoTask>> LoadTaskByProjectIdAsync(int projectId);
}