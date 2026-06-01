import { useNavigate } from "react-router";
import { useTheme } from "../../../context/ThemeContext";
import { useUser } from "../../../context/userDataContext";
import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { updateAdmin } from "../../../Service/userService";

function Settings() {
  const [canEditUsername, setCanEditUsername] = useState(true);
  const [canEditPassword, setCanEditPassword] = useState(true);
  const { tokens } = useTheme();
  const sectionBase = `rounded-3xl border ${tokens.border} ${tokens.surface} ${tokens.shadow} p-6`;
  const sectionLabel = `text-xs uppercase tracking-[0.4em] ${tokens.textMuted}`;
  const navigate = useNavigate();
  const { admin, adminCredintals, handleAdminCredintals } = useUser();
  const [enteredPasssword, setEnteredPasssword] = useState(
    adminCredintals.password
  );
  const [enteredUsername, setEnteredUsername] = useState(
    adminCredintals.username
  );
  const [isProfile, setIsProfile] = useState(false);
  if (!admin) {
    return navigate("/signin");
  }
  const inputClasses = `w-full rounded-2xl border ${tokens.inputBorder} ${tokens.inputBackground} ${tokens.inputText} px-4 py-3 text-base shadow-sm shadow-black/50 transition ${tokens.focusRing}`;

  return (
    <div
      className={`min-h-screen px-4 py-8 sm:px-8 lg:px-12 ${tokens.background} ${tokens.textPrimary}`}
    >
      <header className="mb-8 max-w-3xl space-y-2">
        <p className={sectionLabel}>Settings</p>
        <h2 className={`text-3xl font-semibold ${tokens.textPrimary}`}>
          Account & workspace controls
        </h2>
        <p className={`text-sm ${tokens.textMuted} max-w-2xl`}>
          Tune your profile, notifications, preferences, and security posture in
          one place.
        </p>
      </header>

      <div className="space-y-6">
        <section className={`${sectionBase} space-y-5`}>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className={sectionLabel}>Profile</p>
              <h3 className={`text-2xl font-semibold ${tokens.textPrimary} `}>
                {adminCredintals.username}
              </h3>
            </div>
            <button
              type="button"
              className={`cursor-pointer rounded-full border ${tokens.border} px-5 py-2 text-sm font-semibold ${tokens.primary} ${tokens.hover} transition`}
              onClick={() => {
                setIsProfile((p) => !p);
              }}
            >
              {isProfile ? "Hide" : "Show"} profile
            </button>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <span
              className={`rounded-2xl border ${tokens.border} px-3 py-1 text-xs ${tokens.textMuted}`}
            >
              Admin
            </span>
          </div>
        </section>

        {isProfile && (
          <section
            className={`${sectionBase} space-y-6 border-dashed border-slate-700/60 bg-slate-950/40`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className={sectionLabel}>Security controls</p>
                <h3 className={`text-xl font-semibold ${tokens.textPrimary}`}>
                  Credentials
                </h3>
              </div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                Protected
              </p>
            </div>

            <form
              className="mt-8 space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <label
                className={`flex flex-col gap-2 text-sm font-medium ${tokens.formTextPrimary}`}
              >
                Username
                <div className="w-full flex gap-6 items-center">
                  <input
                    className={inputClasses + " w-[80%] "}
                    onChange={(i) => {
                      setEnteredUsername(i.target.value);
                    }}
                    value={
                      !canEditUsername
                        ? enteredUsername
                        : adminCredintals.username
                    }
                    type="text"
                    placeholder="enter username"
                    disabled={canEditUsername}
                  />
                  <FaEdit
                    onClick={() => {
                      setCanEditUsername((p) => !p);
                    }}
                    size={24}
                    className="hover:brightness-75 cursor-pointer"
                  />
                </div>
              </label>

              <label
                className={`flex flex-col gap-2 text-sm font-medium ${tokens.formTextPrimary}`}
              >
                Password
                <div className="w-full flex gap-6 items-center">
                  <input
                    className={inputClasses + " w-[80%] "}
                    onChange={(i) => {
                      setEnteredPasssword(i.target.value);
                    }}
                    value={
                      !canEditPassword
                        ? enteredPasssword
                        : adminCredintals.password
                    }
                    type="password"
                    placeholder="enter password"
                    disabled={canEditPassword}
                  />
                  <FaEdit
                    onClick={() => {
                      setCanEditPassword((p) => !p);
                    }}
                    size={24}
                    className="hover:brightness-75 cursor-pointer"
                  />
                </div>
              </label>
              <button
                onClick={async () => {
                  await updateAdmin(
                    enteredUsername || adminCredintals.username,
                    enteredPasssword || adminCredintals.password
                  );
                  handleAdminCredintals({
                    username: enteredUsername || adminCredintals.username,
                    password: enteredPasssword || adminCredintals.password
                  });
                  setIsProfile(false);
                }}
                className="hover:brightness-105 transition cursor-pointer px-6 py-2 text-white bg-green-600 sm:w-fit w-full"
              >
                Save
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}

export default Settings;
