using ToDoApp.Tasks;
using ToDoApp.Users;

namespace ToDoApp.Projects;

public interface IProjectStorage
{
    Task<Project?> GetByIdAsync(int id);

    Task<List<Project>> LoadProjectAsync();

    Task SaveProjectAsync(Project project);

    Task<bool> RemoveProjectAsync(Project project);

    Task<List<Project>> LoadProjectByUserIdAsync(int userId);
    Task EditProjectAsync(Project project);
    Task<bool> HasTaskAsync(int projectId);
}