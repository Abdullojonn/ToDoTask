using Microsoft.EntityFrameworkCore;
using ToDoApp.Tasks;
using ToDoApp.Users;
using ToDoApp.Data;

namespace ToDoApp.Projects;

public class EfProjectStorage(AppDbContext context) : IProjectStorage
{
    public async Task<Project?> GetByIdAsync(int id)
    {
        return await context.Projects.FirstOrDefaultAsync(project => project.Id == id);
    }

    public async Task<List<Project>> LoadProjectAsync()
    {
        return await context.Projects
            .OrderBy(project => project.Id)
            .ToListAsync();
    }

    public async Task SaveProjectAsync(Project project)
    {
        context.Projects.Add(project);

        await context.SaveChangesAsync();
    }

    public async Task<bool> RemoveProjectAsync(Project project)
    {
        context.Projects.Remove(project);
        await context.SaveChangesAsync();

        return true;
    }

    public async Task<List<Project>> LoadProjectByUserIdAsync(int userId)
    {
        return await context.Projects
            .Where(project => project.Users.Any(user => user.UserId == userId))
            .OrderBy(project => project.Id)
            .ToListAsync();
    }

    public async Task EditProjectAsync(Project project)
    {
        context.Projects.Update(project);
        await context.SaveChangesAsync();
    }

    public async Task<bool> HasTaskAsync(int projectid)
    {
        return await context.Tasks
            .AnyAsync(task => task.ProjectId == projectid);
    }
}