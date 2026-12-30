import { FiLock, FiShield, FiSave } from "react-icons/fi";
import useUser from "../../../../hooks/useUser";
import { updatePassword } from "../../../../service/user";
import { useState } from "react";
import Toast from "../../../../components/common/Toast";
import Button from "../../../../components/common/Button";
function Settings() {
  const { user, handleLogout } = useUser();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleButtonClick() {
    if (loading) return;
    setSuccess("");
    setError("");
    if ([...value].length < 12 || new TextEncoder().encode(value).length > 72) {
      setError("Use at least 12 characters and at most 72 UTF-8 bytes.");
      return;
    }
    setLoading(true);
    try {
      await updatePassword(user, value);
      setValue("");
      setSuccess("Your password has been updated.");
    } catch (err) {
      if (err.status === 401) return handleLogout();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="max-w-3xl mx-auto w-full px-4 py-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Security Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Update your account password and keep your dashboard secure.
        </p>
      </div>

      {/* CARD */}
      {error && (
        <Toast theme="warning" title="Could not update password" msg={error} />
      )}
      {success && <Toast theme="success" title="Success" msg={success} />}
      <div
        className="
        mt-6
          relative overflow-hidden
          rounded-3xl
          border border-gray-200
          bg-white
          shadow-sm
        "
      >
        {/* TOP DECORATION */}
        <div
          className="
            h-2 w-full
            bg-gradient-to-r
            from-blue-500
            via-indigo-500
            to-purple-500
          "
        />

        <div className="p-6 sm:p-8">
          {/* ICON + TITLE */}
          <div className="flex items-center gap-4 mb-8">
            <div
              className="
                flex items-center justify-center
                w-14 h-14
                rounded-2xl
                bg-blue-100
                text-blue-600
              "
            >
              <FiShield size={26} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Change Password
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Choose a strong password to protect your account.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="space-y-6">
            {/* NEW PASSWORD */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                New Password
              </label>

              <div className="relative">
                <FiLock
                  className="
                    absolute left-4 top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                  size={18}
                />

                <input
                  type="password"
                  placeholder="Enter new password"
                  value={value}
                  autoComplete="new-password"
                  disabled={loading}
                  onChange={event => {
                    setValue(event.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  className="
                    w-full
                    rounded-2xl
                    border border-gray-200
                    bg-gray-50

                    py-3 pl-12 pr-4

                    text-gray-800
                    placeholder:text-gray-400

                    outline-none
                    transition-all duration-200

                    focus:border-blue-400
                    focus:bg-white
                    focus:ring-4
                    focus:ring-blue-100
                  "
                />
              </div>
            </div>

            {/* ACTIONS */}
            <div className="pt-2 flex items-center justify-end">
              <Button disabled={loading} onClick={handleButtonClick} theme="primary">
                <FiSave size={18} />

                <span>Update Password</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
