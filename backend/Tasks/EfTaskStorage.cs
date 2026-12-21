using Microsoft.EntityFrameworkCore;
using ToDoApp.Data;

namespace ToDoApp.Tasks;

public class EfTaskStorage(AppDbContext context) : ITaskStorage
{
    public async Task<TodoTask?> GetByIdAsync(int id)
    {
        return await context.Tasks.FirstOrDefaultAsync(task => task.Id == id);
    }

    public async Task<List<TodoTask>> LoadTaskAsync()
    {
        return await context.Tasks.OrderBy(task => task.Id).ToListAsync();
    }

    public async Task SaveTaskAsync(TodoTask task)
    {
        context.Tasks.Add(task);

        await context.SaveChangesAsync();
    }

    public async Task<bool> RemoveTaskAsync(TodoTask task)
    {
        context.Tasks.Remove(task);

        await context.SaveChangesAsync();
        return true;
    }

    public async Task<List<TodoTask>> FindTaskAsync(string title, int projectId)
    {
        var tasks = await context.Tasks
            .Where(task => task.ProjectId == projectId)
            .Where(task => task.Title.Contains(title))
            .ToListAsync();

        return tasks;
    }

    public async Task<List<TodoTask>> LoadTaskByUserIdAsync(int userId)
    {
        return await context.Tasks
            .Where(task => task.UserId == userId)
            .OrderBy(task => task.Id)
            .ToListAsync();
    }

    public async Task<List<TodoTask>> SearchByDeadLineAsync(int projectId, DateTime now)
    {
        return await context.Tasks
            .Where(task => task.ProjectId == projectId
                && !task.Done
                && task.DeadLine < now)
            .ToListAsync();
    }

    public async Task<List<TodoTask>> LoadTaskByProjectIdAsync(int projectId)
    {
        return await context.Tasks
            .Where(task => task.ProjectId == projectId)
            .OrderBy(task => task.Id)
            .ToListAsync();
    }
}
