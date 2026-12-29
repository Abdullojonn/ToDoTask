namespace ToDoApp.Users.Handlers;

public class RegisterUserCommandHandler(IUserStorage userStorage, Logger logger)
{
    public async Task<RegisterResponse> HandleCommand(RegisterUserCommand command)
    {
        string? name = command.Name?.Trim();

        if (string.IsNullOrEmpty(name) || name.Length > 100)
        {
            throw new ArgumentException("Имя должно содержать от 1 до 100 символов");
        }

        string? password = command.Password;

        if(string.IsNullOrWhiteSpace(password) || password.Length > 50)
        {
            throw new ArgumentException("Пароль должно содержать от 1 до 50 символов");
        }

        string? lastName = command.LastName?.Trim();

        if (lastName != null && lastName.Length > 100)
        {
            throw new ArgumentException("Фамилия не может быть длиннее 100 символов");
        }
        
        var found = await userStorage.FindUserByNameAsync(name);

        if (found != null)
        {
            throw new ArgumentException("Имя уже используется.");
        }


        User user = new User{
            Name = name,
            Password = password,
            // Колонка LastName помечена IsRequired(), поэтому пустую фамилию
            // сохраняем как пустую строку, а не как null — иначе SQLite вернёт 500.
            LastName = lastName ?? string.Empty
        };

        await userStorage.SaveUserAsync(user);
        logger.LogInfo($"Зарегистрировалься пользователь {name}");

        return new RegisterResponse
        {
            Id = user.Id,
            Name = user.Name,
            LastName = user.LastName
        };
    }
}