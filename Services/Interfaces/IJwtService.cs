using LeaveManagementAPI.Models;

namespace LeaveManagementAPI.Services.Interfaces
{
    public interface IJwtService
    {
        string GenerateToken(Employee employee);
    }
}