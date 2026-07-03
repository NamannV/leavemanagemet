using LeaveManagementAPI.Data;
using LeaveManagementAPI.DTOs;
using LeaveManagementAPI.Models;
using LeaveManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace LeaveManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IJwtService _jwtService;

        public AuthController(AppDbContext context, IJwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }

[HttpPost("register")]
        public IActionResult Register(RegisterDto dto)
        {
            // Check if email already exists
            if (_context.Employees.Any(e => e.Email == dto.Email))
            {
                return BadRequest(new
                {
                    Message = "Email already exists."
                });
            }

            var employee = new Employee
            {
                Name = dto.Name,
                Email = dto.Email,
                Password = dto.Password, 
                Department = dto.Department,
                Role = dto.Role
            };

            _context.Employees.Add(employee);
            _context.SaveChanges();

            return Ok(new
            {
                Message = "Employee registered successfully.",
                EmployeeId = employee.Id
            });
        }
        [HttpPost("login")]
        public IActionResult Login(LoginDto dto)
        {
            var employee = _context.Employees
                .FirstOrDefault(e => e.Email == dto.Email);

            if (employee == null || employee.Password != dto.Password)
            {
                return Unauthorized(new
                {
                    Message = "Invalid email or password."
                });
            }

            var token = _jwtService.GenerateToken(employee);

            return Ok(new
            {
                Message = "Login successful.",
                Token = token,
                EmployeeId = employee.Id,
                Name = employee.Name,
                Email = employee.Email,
                Role = employee.Role
            });
        }
    }
}