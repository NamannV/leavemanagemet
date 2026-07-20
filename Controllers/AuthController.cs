using System.Security.Claims;
using LeaveManagementAPI.Data;
using LeaveManagementAPI.DTOs;
using LeaveManagementAPI.Models;
using LeaveManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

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
        public async Task<IActionResult> Register(RegisterDto dto)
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
                Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Department = dto.Department,
                Role = dto.Role
            };



            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            employee.EmployeeId = $"EMP{employee.Id:D4}";

            await _context.SaveChangesAsync();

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

            if (employee == null)
            {
                return Unauthorized("Invalid email or password.");
            }

            if (!BCrypt.Net.BCrypt.Verify(dto.Password, employee.Password))
            {
                return Unauthorized("Invalid email or password.");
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
        [Authorize]
        [HttpGet("profile")]
        public IActionResult GetProfile()
        {
            var employeeId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var employee = _context.Employees
                .Where(e => e.Id == employeeId)
                .Select(e => new
                {
                    e.EmployeeId,
                    e.Name,
                    e.Email,
                    e.Department,
                    e.Role
                })
                .FirstOrDefault();

            if (employee == null)
            {
                return NotFound(new
                {
                    Message = "Employee not found."
                });
            }

            return Ok(employee);
        }
        [Authorize]
        [HttpPut("change-password")]
        public async Task<IActionResult> ChangePassword(ChangePasswordDto dto)
        {
            var employeeId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var employee = await _context.Employees.FindAsync(employeeId);

            if (employee == null)
                return NotFound(new
                {
                    Message = "Employee not found."
                });

            if (!BCrypt.Net.BCrypt.Verify(dto.CurrentPassword, employee.Password))
            {
                return BadRequest(new
                {
                    Message = "Current password is incorrect."
                });
            }

            employee.Password = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = "Password updated successfully."
            });
        }
    }
}