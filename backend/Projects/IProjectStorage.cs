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
    Task<bool> DoesUserHaveAccessToProjectAsync(int projectId, int userId);
    Task AddUserToProjectAsync(int projectId, int userId);
    Task<bool> RemoveUserFromProjectAsync(int projectId, int userId);
    Task<List<User>> LoadProjectUsersAsync(int projectId);
}