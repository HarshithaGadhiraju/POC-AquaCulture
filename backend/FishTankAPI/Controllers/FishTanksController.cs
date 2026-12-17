using Microsoft.AspNetCore.Mvc;
using FishTankAPI.DTOs;
using FishTankAPI.Interfaces;

namespace FishTankAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FishTanksController : ControllerBase
{
    private readonly IFishTankService _service;

    public FishTanksController(IFishTankService service)
    {
        _service = service;
    }

    [HttpGet]
    public ActionResult<IEnumerable<FishTankDto>> GetByUser([FromQuery] string owner)
    {
        return Ok(_service.GetByOwner(owner));
    }

    [HttpGet("feeding")]
    public ActionResult<IEnumerable<FeedingRowDto>> GetFeeding([FromQuery] string owner)
    {
        return Ok(_service.GetFeedingByOwner(owner));
    }

    [HttpGet("home")]
    public ActionResult<IEnumerable<HomeRowDto>> GetHomeData([FromQuery] string owner)
    {
        return Ok(_service.GetHomeDataByOwner(owner));
    }

    [HttpGet("{id}")]
    public ActionResult<FishTankDto> GetById(string id)
    {
        var tank = _service.GetById(id);
        return tank is null ? NotFound() : Ok(tank);
    }
}
