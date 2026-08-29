import React, { useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaShieldAlt,
  FaFighterJet,
  FaAnchor,
  FaCheckCircle,
  FaClock,
  FaUserSlash,
  FaStar,
  FaCalendarAlt,
} from "react-icons/fa";
import personnelSchema from "../../validators/personnelSchema";
import Select from "../../common/Select/Select";

const categoryOptions = [
  { value: "army", label: "Army", icon: <FaShieldAlt size={13} /> },
  { value: "airforce", label: "Airforce", icon: <FaFighterJet size={13} /> },
  { value: "navy", label: "Navy", icon: <FaAnchor size={13} /> },
];

const rankOptions = [
  "sepoy",
  "corporal",
  "sergeant",
  "lieutenant",
  "captain",
  "major",
  "colonel",
  "brigadier",
  "general",
].map((rank) => ({
  value: rank,
  label: rank.charAt(0).toUpperCase() + rank.slice(1),
  icon: <FaStar size={12} color="#58a6ff" />,
}));

const statusOptions = [
  {
    value: "active",
    label: "Active",
    icon: <FaCheckCircle size={13} color="#3fb950" />,
  },
  {
    value: "on_leave",
    label: "On Leave",
    icon: <FaClock size={13} color="#ffc107" />,
  },
  {
    value: "retired",
    label: "Retired",
    icon: <FaUserSlash size={13} color="#ff4d4d" />,
  },
];

const defaultValues = {
  full_name: "",
  age: "",
  height: "",
  category: "army",
  rank: "sepoy",
  unit: "",
  join_date: null,
  status: "active",
  contact_number: "",
};

const formatDateToString = (date) => {
  if (!date) return "";
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const PersonnelForm = ({ initialData, onSubmit, onCancel, submitting }) => {
  const datePickerRef = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(personnelSchema),
    defaultValues,
  });

  useEffect(() => {
    if (initialData) {
      reset({
        full_name: initialData.full_name,
        age: initialData.age,
        height: initialData.height,
        category: initialData.category,
        rank: initialData.rank,
        unit: initialData.unit,
        join_date: initialData.join_date
          ? new Date(initialData.join_date.slice(0, 10))
          : null,
        status: initialData.status,
        contact_number: initialData.contact_number,
      });
    } else {
      reset(defaultValues);
    }
  }, [initialData, reset]);

  const handleFormSubmit = (data) => {
    onSubmit({
      ...data,
      join_date: formatDateToString(data.join_date),
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="personnel-form__group">
        <label className="personnel-form__label">Full Name</label>
        <input className="personnel-form__input" {...register("full_name")} />
        {errors.full_name && (
          <p className="personnel-form__error">{errors.full_name.message}</p>
        )}
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Age</label>
        <input
          type="number"
          className="personnel-form__input"
          {...register("age")}
        />
        {errors.age && (
          <p className="personnel-form__error">{errors.age.message}</p>
        )}
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Height (cm)</label>
        <input
          type="number"
          step="0.1"
          className="personnel-form__input"
          {...register("height")}
        />
        {errors.height && (
          <p className="personnel-form__error">{errors.height.message}</p>
        )}
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Category</label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onChange={field.onChange}
              options={categoryOptions}
            />
          )}
        />
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Rank</label>
        <Controller
          name="rank"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onChange={field.onChange}
              options={rankOptions}
            />
          )}
        />
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Unit</label>
        <input className="personnel-form__input" {...register("unit")} />
        {errors.unit && (
          <p className="personnel-form__error">{errors.unit.message}</p>
        )}
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Join Date</label>
        <Controller
          name="join_date"
          control={control}
          render={({ field }) => (
            <div className="personnel-form__date-wrapper">
              <DatePicker
                ref={datePickerRef}
                selected={field.value}
                onChange={(date) => field.onChange(date)}
                dateFormat="dd/MM/yyyy"
                placeholderText="Select join date"
                className="personnel-form__input"
                calendarClassName="personnel-datepicker"
                showPopperArrow={false}
                maxDate={new Date()}
              />
              <FaCalendarAlt
                className="personnel-form__date-icon"
                onClick={() => datePickerRef.current.setOpen(true)}
              />
            </div>
          )}
        />
        {errors.join_date && (
          <p className="personnel-form__error">{errors.join_date.message}</p>
        )}
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Status</label>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onChange={field.onChange}
              options={statusOptions}
            />
          )}
        />
      </div>

      <div className="personnel-form__group">
        <label className="personnel-form__label">Contact Number</label>
        <input
          className="personnel-form__input"
          {...register("contact_number")}
        />
        {errors.contact_number && (
          <p className="personnel-form__error">
            {errors.contact_number.message}
          </p>
        )}
      </div>

      <div className="modal-footer">
        <button
          type="button"
          className="personnel-form__cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="personnel-form__submit-btn"
          disabled={submitting}
        >
          {submitting
            ? "Saving..."
            : initialData
              ? "Update Soldier"
              : "Add Soldier"}
        </button>
      </div>
    </form>
  );
};

export default PersonnelForm;
