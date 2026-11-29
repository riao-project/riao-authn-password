export interface Password {
	id: string;
	principal_id: string;
	password_hash: string;
	created_at: Date;
	deactivated_at?: Date | null;
	failed_authentication_count?: number;
	locked_until?: Date | null;
}
