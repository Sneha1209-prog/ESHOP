
using API.Data;
using API.Entities;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // REGISTER

        [HttpPost("register")]
        public IActionResult Register(User user)
        {
            _context.Users.Add(user);

            _context.SaveChanges();

            return Ok("User Registered Successfully");
        }

        // LOGIN

        [HttpPost("login")]
        public IActionResult Login(User loginUser)
        {
            var user = _context.Users.FirstOrDefault(x =>
                x.Email == loginUser.Email &&
                x.Password == loginUser.Password
            );

            if(user == null)
            {
                return BadRequest("Invalid Email or Password");
            }

            return Ok(user);
        }
    }
}

