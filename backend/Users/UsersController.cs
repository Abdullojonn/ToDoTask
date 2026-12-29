using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ToDoApp.Users.Handlers;

namespace ToDoApp.Users;

[ApiController]
[Route("api/users")]
public class UsersController(
    RegisterUserCommandHandler registerUserCommandHandler,
    LoginUserCommandHandler loginUserCommandHandler,
    GetUsersCommandHandler getUsersCommandHandler)
: ControllerBase
{
    [HttpPost("register")]
    public  async Task<ActionResult<RegisterResponse>> Register([FromBody] RegisterUserCommand command)
    {
        try
        {
            var response = await registerUserCommandHandler.HandleCommand(command);
            return Ok(response);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
    }

    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginCommand command)
    {
        try
        {
            var response = await loginUserCommandHandler.HandleCommand(command);
            return Ok(response);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
    }

    [Authorize]
    [HttpGet("get")]
    public async Task<ActionResult<List<UserResponse>>> Get()
    {
        try
        {
            var response = await getUsersCommandHandler.GetUsersAsync();
            return Ok(response);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
    }
}
