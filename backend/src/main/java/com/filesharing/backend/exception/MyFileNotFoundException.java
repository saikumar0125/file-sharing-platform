package com.filesharing.backend.exception;

public class MyFileNotFoundException extends RuntimeException {
    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	public MyFileNotFoundException(String msg) { super(msg); }
    public MyFileNotFoundException(String msg, Throwable t) { super(msg, t); }
}
