using System.Security.Claims;
using LeaveManagementAPI.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            var employeeId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var role = User.FindFirstValue(ClaimTypes.Role)!;

            if (role == "Manager")
            {
                var monthlyTrend = await _context.LeaveRequests
                    .GroupBy(x => x.AppliedDate.Month)
                    .Select(g => new
                    {
                        month = g.Key,
                        count = g.Count()
                    })
                    .ToListAsync();

                var activities = await _context.LeaveRequests
                    .OrderByDescending(x => x.AppliedDate)
                    .Take(5)
                    .Select(x => new
                    {
                        title = $"Leave {x.Status}",
                        description = x.Reason,
                        date = x.AppliedDate
                    })
                    .ToListAsync();

                var notifications = new List<string>();

                var pending = await _context.LeaveRequests
                    .CountAsync(x => x.Status == "Pending");

                if (pending > 0)
                    notifications.Add($"{pending} Leave Requests Pending");

                var unread = await _context.Messages
                    .CountAsync(x => x.ReceiverId == employeeId && !x.IsRead);

                if (unread > 0)
                    notifications.Add($"{unread} New Messages");

                return Ok(new
                {
                    cards = new
                    {
                        totalEmployees = await _context.Employees.CountAsync(),
                        pendingLeaves = pending,
                        approvedLeaves = await _context.LeaveRequests
                            .CountAsync(x => x.Status == "Approved"),
                        unreadMessages = unread
                    },

                    monthlyTrend,

                    recentActivity = activities,

                    notifications
                });
            }

            // ================= EMPLOYEE =================

            var employeeMonthlyTrend = await _context.LeaveRequests
                .Where(x => x.EmployeeId == employeeId)
                .GroupBy(x => x.AppliedDate.Month)
                .Select(g => new
                {
                    month = g.Key,
                    count = g.Count()
                })
                .ToListAsync();

            var recentActivityEmployee = await _context.LeaveRequests
                .Where(x => x.EmployeeId == employeeId)
                .OrderByDescending(x => x.AppliedDate)
                .Take(5)
                .Select(x => new
                {
                    title = $"Leave {x.Status}",
                    description = x.Reason,
                    date = x.AppliedDate
                })
                .ToListAsync();

            var employeeNotifications = new List<string>();

            var pendingLeaves = await _context.LeaveRequests
                .CountAsync(x =>
                    x.EmployeeId == employeeId &&
                    x.Status == "Pending");

            if (pendingLeaves > 0)
                employeeNotifications.Add($"{pendingLeaves} Leave Requests Pending");

            var unreadMessages = await _context.Messages
                .CountAsync(x =>
                    x.ReceiverId == employeeId &&
                    !x.IsRead);

            if (unreadMessages > 0)
                employeeNotifications.Add($"{unreadMessages} New Messages");

            return Ok(new
            {
                cards = new
                {
                    pendingLeaves,
                    approvedLeaves = await _context.LeaveRequests
                        .CountAsync(x =>
                            x.EmployeeId == employeeId &&
                            x.Status == "Approved"),

                    rejectedLeaves = await _context.LeaveRequests
                        .CountAsync(x =>
                            x.EmployeeId == employeeId &&
                            x.Status == "Rejected"),

                    unreadMessages
                },

                monthlyTrend = employeeMonthlyTrend,

                recentActivity = recentActivityEmployee,

                notifications = employeeNotifications
            });
        }
    }
}