"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Popconfirm,
  message,
  Spin,
} from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    setLoading(true);
    try {
      const res = await fetch("/api/students");
      const data = await res.json();
      setStudents(data);
    } catch {
      message.error("Gagal memuat data siswa");
    } finally {
      setLoading(false);
    }
  }

  function openAddModal() {
    setEditingStudent(null);
    form.resetFields();
    setModalOpen(true);
  }

  function openEditModal(record) {
    setEditingStudent(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  }

  async function handleModalOk() {
    try {
      const values = await form.validateFields();
      setModalLoading(true);

      if (editingStudent) {
        await fetch(`/api/students/${editingStudent.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        message.success("Data siswa diperbarui");
      } else {
        await fetch("/api/students", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        message.success("Data siswa ditambahkan");
      }

      setModalOpen(false);
      fetchStudents();
    } catch {
      message.error("Gagal menyimpan data");
    } finally {
      setModalLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      setLoading(true);
      await fetch(`/api/students/${id}`, { method: "DELETE" });
      message.success("Data siswa dihapus");
      fetchStudents();
    } catch {
      message.error("Gagal menghapus data");
    } finally {
      setLoading(false);
    }
  }

  const columns = [
    { title: "ID", dataIndex: "id", key: "id", width: 80 },
    { title: "Nama", dataIndex: "name", key: "name" },
    { title: "Usia", dataIndex: "age", key: "age", width: 100 },
    { title: "Jurusan", dataIndex: "major", key: "major" },
    {
      title: "Aksi",
      key: "actions",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={<EditOutlined />} onClick={() => openEditModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Yakin ingin menghapus?"
            onConfirm={() => handleDelete(record.id)}
            okText="Ya"
            cancelText="Batal"
          >
            <Button danger icon={<DeleteOutlined />}>
              Hapus
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h2>Daftar Siswa</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
          Tambah Siswa
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table rowKey="id" dataSource={students} columns={columns} />
      </Spin>

      <Modal
        title={editingStudent ? "Edit Siswa" : "Tambah Siswa"}
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        confirmLoading={modalLoading}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Nama"
            name="name"
            rules={[{ required: true, message: "Masukkan nama siswa" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Usia"
            name="age"
            rules={[{ required: true, message: "Masukkan usia" }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item
            label="Jurusan"
            name="major"
            rules={[{ required: true, message: "Pilih jurusan" }]}
          >
            <Select>
              <Select.Option value="RPL">RPL</Select.Option>
              <Select.Option value="TKJ">TKJ</Select.Option>
              <Select.Option value="AKL">AKL</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
