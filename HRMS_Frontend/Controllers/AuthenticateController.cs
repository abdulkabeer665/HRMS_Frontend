using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace HRMS_Frontend.Controllers
{
    public class AuthenticateController : Controller
    {
        // GET: Authenticate

        public ActionResult Login()
        {
            return View();
        }
    }
}