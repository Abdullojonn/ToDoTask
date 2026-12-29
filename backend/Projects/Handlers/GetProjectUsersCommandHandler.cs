using ToDoApp.Users;

namespace ToDoApp.Projects.Handlers;

public class GetProjectUsersCommandHandler(
    IProjectStorage projectStorage,
    ProjectAccessChecker projectAccessChecker)
{
    public async Task<List<UserResponse>> GetProjectUsersAsync(int projectId)
    {
        await projectAccessChecker.EnsureAccessAsync(projectId);

        var users = await projectStorage.LoadProjectUsersAsync(projectId);

        return users
            .Select(user => user.MapToResponse())
            .ToList();
    }
}
