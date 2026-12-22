// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { publicApi } from "./api/api";
import AuthProvider from "./auth/AuthProvider";
import MorgueApplication from "./MorgueApplication";

const original = axios.defaults.adapter;
const requests: InternalAxiosRequestConfig[] = [];
let loginStatus: number;
let recordsStatus: number;
let token: string;

beforeEach(() => {
	loginStatus = recordsStatus = 200;
	token = "header." + btoa(JSON.stringify({ sub: "staff", exp: Date.now() / 1000 + 900 })) + ".signature";
	axios.defaults.adapter = publicApi.defaults.adapter = async config => {
		requests.push(config);
		const login = config.url === "/auth/login";
		const status = login ? loginStatus : recordsStatus;
		const data = login ? { accessToken: token } : {
			content: [{ id: "1", deceasedId: "AB0001", createdAt: "2026-01-01", lastModifiedAt: "2026-01-01" }],
		};
		const response = { config, status, data, headers: {}, statusText: "" };
		if (status >= 400) throw new AxiosError("Request failed", undefined, config, undefined, response);
		return response;
	};
	render(<AuthProvider><MorgueApplication /></AuthProvider>);
});

afterEach(() => {
	cleanup();
	vi.useRealTimers();
	requests.length = 0;
	axios.defaults.adapter = publicApi.defaults.adapter = original;
});

async function signIn() {
	fireEvent.change(screen.getByLabelText("Username"), { target: { value: "staff" } });
	fireEvent.change(screen.getByLabelText("Password"), { target: { value: "example" } });
	await act(async () => { fireEvent.click(screen.getByText("Sign in")); });
}

it("gates records, authenticates listing and creation, and clears private data on logout", async () => {
	expect(requests).toHaveLength(0);
	await signIn();
	expect(screen.getByText("AB0001")).toBeTruthy();
	expect(requests[0].headers.Authorization).toBeUndefined();
	fireEvent.change(screen.getByLabelText("Enter deceased number:"), { target: { value: "AB0002" } });
	await act(async () => { fireEvent.click(screen.getByText("Add")); });
	expect(requests.map(r => r.method)).toEqual(["post", "get", "post", "get"]);
	for (const request of requests.slice(1)) {
		expect(request.headers.Authorization).toBe("Bearer " + token);
	}
	fireEvent.click(screen.getByText("Sign out"));
	expect(screen.queryByText("AB0001")).toBeNull();
	expect(requests[1].signal?.aborted).toBe(true);
	expect(screen.getByText("Sign in")).toBeTruthy();
});

it("keeps invalid credentials on the login screen", async () => {
	loginStatus = 401;
	await signIn();
	expect(screen.getByRole("alert").textContent).toMatch(/Incorrect/);
	expect(requests).toHaveLength(1);
});

it("ends the session on a protected 401", async () => {
	recordsStatus = 401;
	await signIn();
	expect(screen.getByText(/session expired/)).toBeTruthy();
});

it("keeps the session on a 403", async () => {
	recordsStatus = 403;
	await signIn();
	expect(screen.getByText("Sign out")).toBeTruthy();
	expect(screen.getByRole("alert").textContent).toMatch(/permission/);
});

it("expires an idle session", async () => {
	vi.useFakeTimers();
	await signIn();
	expect(screen.getByText("AB0001")).toBeTruthy();
	act(() => vi.advanceTimersByTime(901000));
	expect(screen.queryByText("AB0001")).toBeNull();
	expect(screen.getByText(/session expired/)).toBeTruthy();
});
