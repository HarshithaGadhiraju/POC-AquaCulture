using FishTankAPI.Models;

namespace FishTankAPI.Data;

public static class FishTankData
{
    public static readonly List<FishTank> Tanks = new()
    {
        new FishTank
        {
            Id = "TK-001", Name = "Chevuru Primary - 1", Type = "Freshwater", FishType = "White", Acres = 40, FeedCost = 12500,
            Status = "Healthy", CropStartDate = "2025-01-10", Owner = "admin", Capacity = 40, FishCount = 18,
            WaterParams = new WaterParams { Temperature = 26.5, Ph = 7.2, Oxygen = 7.8, Ammonia = 0.01, Quality = "Excellent" },
            FishDetails = new List<FishDetail>
            {
                new() { Species = "Rohu", Count = 10, Health = "Excellent", AgeMonths = 8 },
                new() { Species = "Catla", Count = 8, Health = "Good", AgeMonths = 10 },
            },
            Feeding = new FeedingInfo { Schedule = "Twice Daily", LastFeeding = "2025-07-14 08:00", NextFeeding = "2025-07-14 18:00", MaintenanceStatus = "Up to Date" },
            Alerts = new AlertsHistory
            {
                RecentAlerts = new List<Alert> { new() { Message = "pH slightly elevated", Severity = "info", Date = "2025-07-13" } },
                MaintenanceHistory = new List<string> { "2025-07-01: Full water change", "2025-06-15: Filter cleaned" },
                ActivityLogs = new List<string> { "2025-07-14: Morning feeding completed", "2025-07-13: Water parameters checked" },
                Notifications = new List<string> { "Next maintenance due: 2025-07-20" },
            }
        },
        new FishTank
        {
            Id = "TK-002", Name = "Chevuru Primary - 2", Type = "Freshwater", FishType = "White", Acres = 30, FeedCost = 9800,
            Status = "Warning", CropStartDate = "2025-02-15", Owner = "admin", Capacity = 30, FishCount = 14,
            WaterParams = new WaterParams { Temperature = 27.0, Ph = 7.5, Oxygen = 6.8, Ammonia = 0.04, Quality = "Fair" },
            FishDetails = new List<FishDetail>
            {
                new() { Species = "Rohu", Count = 8, Health = "Good", AgeMonths = 6 },
                new() { Species = "Mrigal", Count = 6, Health = "Fair", AgeMonths = 7 },
            },
            Feeding = new FeedingInfo { Schedule = "Twice Daily", LastFeeding = "2025-07-14 09:00", NextFeeding = "2025-07-14 19:00", MaintenanceStatus = "Due Soon" },
            Alerts = new AlertsHistory
            {
                RecentAlerts = new List<Alert>
                {
                    new() { Message = "Ammonia trace detected", Severity = "warning", Date = "2025-07-13" },
                    new() { Message = "Oxygen level dropping", Severity = "warning", Date = "2025-07-12" },
                },
                MaintenanceHistory = new List<string> { "2025-07-05: Partial water change", "2025-06-20: Filter checked" },
                ActivityLogs = new List<string> { "2025-07-14: Feeding done", "2025-07-13: Water sample taken" },
                Notifications = new List<string> { "Water change due: 2025-07-16" },
            }
        },
        new FishTank
        {
            Id = "TK-003", Name = "Achavaram", Type = "Freshwater", FishType = "White", Acres = 24, FeedCost = 7600,
            Status = "Healthy", CropStartDate = "2025-03-05", Owner = "admin", Capacity = 60, FishCount = 30,
            WaterParams = new WaterParams { Temperature = 26.0, Ph = 7.0, Oxygen = 8.2, Ammonia = 0.0, Quality = "Good" },
            FishDetails = new List<FishDetail>
            {
                new() { Species = "Catla", Count = 15, Health = "Excellent", AgeMonths = 12 },
                new() { Species = "Rohu", Count = 15, Health = "Good", AgeMonths = 10 },
            },
            Feeding = new FeedingInfo { Schedule = "Twice Daily", LastFeeding = "2025-07-14 08:30", NextFeeding = "2025-07-14 18:30", MaintenanceStatus = "Up to Date" },
            Alerts = new AlertsHistory
            {
                RecentAlerts = new List<Alert>(),
                MaintenanceHistory = new List<string> { "2025-07-03: Water change 30%", "2025-06-18: Filter media replaced" },
                ActivityLogs = new List<string> { "2025-07-14: Morning feeding", "2025-07-12: pH checked" },
                Notifications = new List<string> { "All systems normal" },
            }
        },
        new FishTank
        {
            Id = "TK-004", Name = "Pillalu Tank - 1", Type = "Freshwater", FishType = "Seed", Acres = 7, FeedCost = 3200,
            Status = "Critical", CropStartDate = "2025-04-20", Owner = "admin", Capacity = 20, FishCount = 10,
            WaterParams = new WaterParams { Temperature = 29.0, Ph = 8.1, Oxygen = 5.5, Ammonia = 0.15, Quality = "Poor" },
            FishDetails = new List<FishDetail>
            {
                new() { Species = "Rohu", Count = 6, Health = "Poor", AgeMonths = 4 },
                new() { Species = "Catla", Count = 4, Health = "Fair", AgeMonths = 4 },
            },
            Feeding = new FeedingInfo { Schedule = "Once Daily", LastFeeding = "2025-07-14 10:00", NextFeeding = "2025-07-15 10:00", MaintenanceStatus = "Overdue" },
            Alerts = new AlertsHistory
            {
                RecentAlerts = new List<Alert>
                {
                    new() { Message = "Critical: High ammonia levels!", Severity = "critical", Date = "2025-07-14" },
                    new() { Message = "Oxygen critically low", Severity = "critical", Date = "2025-07-13" },
                },
                MaintenanceHistory = new List<string> { "2025-07-12: Emergency water change", "2025-07-10: Aerator checked" },
                ActivityLogs = new List<string> { "2025-07-14: Emergency alert triggered", "2025-07-13: Water tested" },
                Notifications = new List<string> { "URGENT: Immediate maintenance required!" },
            }
        },
        new FishTank
        {
            Id = "TK-005", Name = "Pillalu Tank - 2", Type = "Freshwater", FishType = "Seed", Acres = 4, FeedCost = 1800,
            Status = "Warning", CropStartDate = "2025-04-25", Owner = "admin", Capacity = 15, FishCount = 8,
            WaterParams = new WaterParams { Temperature = 28.0, Ph = 7.8, Oxygen = 6.0, Ammonia = 0.08, Quality = "Fair" },
            FishDetails = new List<FishDetail>
            {
                new() { Species = "Rohu", Count = 5, Health = "Fair", AgeMonths = 3 },
                new() { Species = "Catla", Count = 3, Health = "Good", AgeMonths = 3 },
            },
            Feeding = new FeedingInfo { Schedule = "Once Daily", LastFeeding = "2025-07-14 10:30", NextFeeding = "2025-07-15 10:30", MaintenanceStatus = "Due Soon" },
            Alerts = new AlertsHistory
            {
                RecentAlerts = new List<Alert>
                {
                    new() { Message = "Ammonia slightly high", Severity = "warning", Date = "2025-07-14" },
                },
                MaintenanceHistory = new List<string> { "2025-07-10: Water change 20%", "2025-07-05: Filter checked" },
                ActivityLogs = new List<string> { "2025-07-14: Feeding done", "2025-07-13: Water tested" },
                Notifications = new List<string> { "Maintenance due: 2025-07-18" },
            }
        },
        new FishTank
        {
            Id = "TK-006", Name = "Prawn Achavaram", Type = "Brackish", FishType = "Normal", Acres = 2, FeedCost = 950,
            Status = "Healthy", CropStartDate = "2025-05-01", Owner = "admin", Capacity = 10, FishCount = 5,
            WaterParams = new WaterParams { Temperature = 27.5, Ph = 7.4, Oxygen = 7.5, Ammonia = 0.02, Quality = "Good" },
            FishDetails = new List<FishDetail>
            {
                new() { Species = "Prawn", Count = 5, Health = "Good", AgeMonths = 2 },
            },
            Feeding = new FeedingInfo { Schedule = "Twice Daily", LastFeeding = "2025-07-14 08:00", NextFeeding = "2025-07-14 18:00", MaintenanceStatus = "Up to Date" },
            Alerts = new AlertsHistory
            {
                RecentAlerts = new List<Alert>(),
                MaintenanceHistory = new List<string> { "2025-07-08: Water change 25%", "2025-06-25: Filter cleaned" },
                ActivityLogs = new List<string> { "2025-07-14: Morning feeding", "2025-07-13: Water parameters checked" },
                Notifications = new List<string> { "All systems normal" },
            }
        },
    };
}
