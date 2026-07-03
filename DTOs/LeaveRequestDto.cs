using System.ComponentModel.DataAnnotations;

namespace LeaveManagementAPI.DTOs
{
    public class LeaveRequestDto
    {
        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime EndDate { get; set; }

        [Required]
        public string Reason { get; set; } = string.Empty;
    }
}