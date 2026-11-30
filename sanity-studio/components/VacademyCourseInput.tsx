
import { useEffect, useMemo, useState } from "react";
import { set, unset, type StringInputProps } from "sanity";

type VacademyCourse = {
  id: string;
  title: string;
  slug: string;
  stream: string;
  format: string;
  image: string;
};

type CoursesResponse = {
  courses?: VacademyCourse[];
  error?: string;
};

const API_BASE_URL =
  process.env.SANITY_STUDIO_API_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://brahmvarchas.org");

const API_URL = `${API_BASE_URL}/api/studio/vacademy-courses`;

export function VacademyCourseInput(props: StringInputProps) {
  const { value, onChange, elementProps } = props;

  const [courses, setCourses] = useState<VacademyCourse[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCourses() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Course API returned ${response.status}`);
        }

        const data: CoursesResponse = await response.json();
        setCourses(data.courses ?? []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error ? err.message : "Unable to load courses."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCourses();

    return () => controller.abort();
  }, []);

  const selectedCourse = courses.find((course) => course.id === value);

  const filteredCourses = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return courses;

    return courses.filter((course) =>
      `${course.title} ${course.stream} ${course.format} ${course.slug}`
        .toLowerCase()
        .includes(term)
    );
  }, [courses, search]);

  return (
    <div>
      {value && (
        <div
          style={{
            padding: "10px 12px",
            marginBottom: 10,
            border: "1px solid #d8d8d8",
            borderRadius: 6,
            background: "#f7f7f7",
          }}
        >
          <strong>
            {selectedCourse?.title ?? "Selected course"}
          </strong>

          <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
            {selectedCourse
              ? `${selectedCourse.stream} · ${selectedCourse.format}`
              : `Course ID: ${value}`}
          </div>

          <button
            type="button"
            onClick={() => onChange(unset())}
            style={{
              marginTop: 8,
              border: 0,
              background: "transparent",
              color: "#b42318",
              cursor: "pointer",
              padding: 0,
            }}
          >
            Remove selection
          </button>
        </div>
      )}

      <input
        {...elementProps}
        type="search"
        value={search}
        onChange={(event) => setSearch(event.currentTarget.value)}
        placeholder="Search Vacademy courses..."
        style={{
          width: "100%",
          padding: "10px 12px",
          border: "1px solid #ccc",
          borderRadius: 6,
          boxSizing: "border-box",
          marginBottom: 10,
        }}
      />

      {loading && <p>Loading Vacademy courses...</p>}

      {error && (
        <p style={{ color: "#b42318", fontSize: 13 }}>
          {error}
        </p>
      )}

      {!loading && !error && (
        <div
          style={{
            maxHeight: 280,
            overflowY: "auto",
            border: "1px solid #ddd",
            borderRadius: 6,
          }}
        >
          {filteredCourses.length === 0 ? (
            <p style={{ padding: 12, color: "#666" }}>
              No matching courses found.
            </p>
          ) : (
            filteredCourses.map((course) => {
              const isSelected = value === course.id;

              return (
                <button
                  key={course.id}
                  type="button"
                  disabled={isSelected}
                  onClick={() => {
                    onChange(set(course.id));
                    setSearch("");
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    width: "100%",
                    padding: 10,
                    textAlign: "left",
                    border: 0,
                    borderBottom: "1px solid #eee",
                    background: isSelected ? "#edf6ed" : "#fff",
                    cursor: isSelected ? "default" : "pointer",
                    opacity: isSelected ? 0.7 : 1,
                  }}
                >
                  <img
                    src={course.image}
                    alt=""
                    style={{
                      width: 46,
                      height: 46,
                      objectFit: "cover",
                      borderRadius: 5,
                      flexShrink: 0,
                    }}
                  />

                  <span style={{ flex: 1, minWidth: 0 }}>
                    <strong
                      style={{
                        display: "block",
                        fontSize: 13,
                        marginBottom: 4,
                      }}
                    >
                      {course.title}
                    </strong>

                    <span style={{ fontSize: 11, color: "#666" }}>
                      {course.stream} · {course.format}
                    </span>
                  </span>

                  <span style={{ fontSize: 12, color: "#287a3d" }}>
                    {isSelected ? "Selected" : "Select"}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
