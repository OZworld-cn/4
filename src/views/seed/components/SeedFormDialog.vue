<template>
  <el-dialog
    :title="type === 'add' ? '新增种子' : '编辑种子'"
    v-model="visible"
    width="600px"
    :close-on-click-modal="false"
    @closed="handleClosed"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="品种名称" prop="variety">
            <el-input v-model="form.variety" placeholder="请输入品种名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="种子类别" prop="category">
            <el-select v-model="form.category" placeholder="请选择类别" style="width: 100%">
              <el-option label="粮食作物" value="GRAIN" />
              <el-option label="蔬菜" value="VEGETABLE" />
              <el-option label="水果" value="FRUIT" />
              <el-option label="经济作物" value="ECONOMIC" />
              <el-option label="其他" value="OTHER" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="规格" prop="specification">
            <el-input v-model="form.specification" placeholder="如：500g/袋" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="库存数量" prop="stock">
            <el-input-number v-model="form.stock" :min="0" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="单位" prop="unit">
            <el-select v-model="form.unit" placeholder="请选择单位" style="width: 100%">
              <el-option label="克(g)" value="g" />
              <el-option label="千克(kg)" value="kg" />
              <el-option label="斤" value="斤" />
              <el-option label="袋" value="袋" />
              <el-option label="包" value="包" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="预警阈值" prop="warningThreshold">
            <el-input-number v-model="form.warningThreshold" :min="0" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="供应商" prop="supplier">
        <el-input v-model="form.supplier" placeholder="请输入供应商名称" />
      </el-form-item>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="购买日期" prop="purchaseDate">
            <el-date-picker
              v-model="form.purchaseDate"
              type="date"
              placeholder="选择日期"
              style="width: 100%"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="单价(元)" prop="price">
            <el-input-number v-model="form.price" :min="0" :precision="2" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="质量等级" prop="quality">
        <el-radio-group v-model="form.quality">
          <el-radio label="A">优等</el-radio>
          <el-radio label="B">良好</el-radio>
          <el-radio label="C">一般</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="备注" prop="notes">
        <el-input
          v-model="form.notes"
          type="textarea"
          :rows="3"
          placeholder="请输入备注信息"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { seedApi } from '@/api/seed'

const props = defineProps({
  modelValue: Boolean,
  type: { type: String, default: 'add' },
  data: { type: Object, default: null }
})

const emit = defineEmits(['update:modelValue', 'success'])

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const formRef = ref(null)
const submitting = ref(false)

const defaultForm = {
  variety: '',
  category: '',
  specification: '',
  stock: 0,
  unit: 'g',
  warningThreshold: 10,
  supplier: '',
  purchaseDate: '',
  price: 0,
  quality: 'A',
  notes: ''
}

const form = reactive({ ...defaultForm })

const rules = {
  variety: [{ required: true, message: '请输入品种名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择种子类别', trigger: 'change' }],
  stock: [{ required: true, message: '请输入库存数量', trigger: 'blur' }],
  unit: [{ required: true, message: '请选择单位', trigger: 'change' }]
}

// 监听数据变化
watch(() => props.data, (val) => {
  if (val) {
    Object.assign(form, val)
  } else {
    Object.assign(form, defaultForm)
  }
}, { immediate: true })

const handleSubmit = async () => {
  await formRef.value.validate()
  submitting.value = true

  try {
    if (props.type === 'add') {
      await seedApi.create(form)
      ElMessage.success('新增成功')
    } else {
      await seedApi.update(props.data.id, form)
      ElMessage.success('更新成功')
    }
    emit('success')
    visible.value = false
  } catch (error) {
    ElMessage.error(props.type === 'add' ? '新增失败' : '更新失败')
  } finally {
    submitting.value = false
  }
}

const handleClosed = () => {
  formRef.value?.resetFields()
  Object.assign(form, defaultForm)
}
</script>
