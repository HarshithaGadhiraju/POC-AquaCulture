using FishTankAPI.Data;
using FishTankAPI.DTOs;
using FishTankAPI.Interfaces;
using FishTankAPI.Models;

namespace FishTankAPI.Services;

public class FishTankService : IFishTankService
{
    public IEnumerable<FishTankDto> GetByOwner(string owner) =>
        FishTankData.Tanks.Where(t => t.Owner == owner).Select(MapToDto);

    public FishTankDto? GetById(string id) =>
        FishTankData.Tanks.Where(t => t.Id == id).Select(MapToDto).FirstOrDefault();

    public IEnumerable<FeedingRowDto> GetFeedingByOwner(string owner) =>
        FishTankData.Tanks.Where(t => t.Owner == owner).Select(t => new FeedingRowDto
        {
            Id = t.Id,
            Name = t.Name,
            FishType = t.FishType,
            Acres = t.Acres,
            Feeding = MapFeedingInfo(t.Feeding)
        });

    public IEnumerable<HomeRowDto> GetHomeDataByOwner(string owner) =>
        FishTankData.Tanks.Where(t => t.Owner == owner).Select(t => new HomeRowDto
        {
            Id = t.Id,
            Name = t.Name,
            CropStartDate = t.CropStartDate,
            FeedCost = t.FeedCost
        });

    private static FishTankDto MapToDto(FishTank t) => new()
    {
        Id = t.Id,
        Name = t.Name,
        Type = t.Type,
        FishType = t.FishType,
        Acres = t.Acres,
        FeedCost = t.FeedCost,
        Status = t.Status,
        CropStartDate = t.CropStartDate,
        Owner = t.Owner,
        Capacity = t.Capacity,
        FishCount = t.FishCount,
        WaterParams = new WaterParamsDto
        {
            Temperature = t.WaterParams.Temperature,
            Ph = t.WaterParams.Ph,
            Oxygen = t.WaterParams.Oxygen,
            Ammonia = t.WaterParams.Ammonia,
            Quality = t.WaterParams.Quality
        },
        FishDetails = t.FishDetails.Select(f => new FishDetailDto
        {
            Species = f.Species,
            Count = f.Count,
            Health = f.Health,
            AgeMonths = f.AgeMonths
        }).ToList(),
        Feeding = MapFeedingInfo(t.Feeding),
        Alerts = new AlertsHistoryDto
        {
            RecentAlerts = t.Alerts.RecentAlerts.Select(a => new AlertDto
            {
                Message = a.Message,
                Severity = a.Severity,
                Date = a.Date
            }).ToList(),
            MaintenanceHistory = t.Alerts.MaintenanceHistory,
            ActivityLogs = t.Alerts.ActivityLogs,
            Notifications = t.Alerts.Notifications
        }
    };

    private static FeedingInfoDto MapFeedingInfo(FeedingInfo f) => new()
    {
        Schedule = f.Schedule,
        LastFeeding = f.LastFeeding,
        NextFeeding = f.NextFeeding,
        MaintenanceStatus = f.MaintenanceStatus
    };
}
